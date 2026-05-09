#!/usr/bin/env python3
import base64
import hashlib
import os
import shutil
import struct
import subprocess
import time
import zlib
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "android-beta-build"
APP_ID = "com.growthjournal.beta"
APP_NAME = "成长记录 Beta"
APK_UNSIGNED = OUT / "growth-journal-beta-unsigned.apk"
APK_SIGNED = OUT / "growth-journal-beta.apk"
SIGNING_DIR = ROOT / ".android-build" / "signing"
ANDROID_MANIFEST = ROOT / "android" / "AndroidManifest.xml"
ANDROID_RES = ROOT / "android" / "res"
ANDROID_JAR = ROOT / ".android-build" / "sdk" / "platforms" / "android-35" / "android.jar"
BUILD_TOOLS = ROOT / ".android-build" / "sdk" / "build-tools"
LOCAL_JAVA_HOME = ROOT / ".android-build" / "jre" / "jdk-17.0.19+10-jre" / "Contents" / "Home"
LOCAL_JDK_HOME = ROOT / ".android-build" / "jdk" / "jdk-17.0.19+10" / "Contents" / "Home"
JAVA_SRC = ROOT / "android" / "src"


def align(data, n=4):
    while len(data) % n:
        data += b"\0"
    return data


def uleb(value):
    out = bytearray()
    while True:
        b = value & 0x7F
        value >>= 7
        if value:
            out.append(b | 0x80)
        else:
            out.append(b)
            break
    return bytes(out)


def chunk(chunk_type, header_size, body):
    return struct.pack("<HHI", chunk_type, header_size, header_size + len(body)) + body


class StringPool:
    UTF8_FLAG = 0x00000100

    def __init__(self, values):
        self.values = []
        for value in values:
            if value not in self.values:
                self.values.append(value)
        self.index = {value: i for i, value in enumerate(self.values)}

    def idx(self, value):
        return self.index[value]

    def build(self):
        offsets = []
        data = bytearray()
        for value in self.values:
            raw = value.encode("utf-8")
            offsets.append(len(data))
            data += uleb(len(value))
            data += uleb(len(raw))
            data += raw + b"\0"
        data = align(bytes(data), 4)
        strings_start = 28 + 4 * len(self.values)
        header = struct.pack(
            "<IIIII",
            len(self.values),
            0,
            self.UTF8_FLAG,
            strings_start,
            0,
        )
        return chunk(0x0001, 28, header + b"".join(struct.pack("<I", o) for o in offsets) + data)


def build_manifest():
    android_uri = "http://schemas.android.com/apk/res/android"
    strings = [
        "android",
        android_uri,
        "manifest",
        "uses-sdk",
        "uses-permission",
        "application",
        "activity",
        "intent-filter",
        "action",
        "category",
        "package",
        "versionCode",
        "versionName",
        "minSdkVersion",
        "targetSdkVersion",
        "name",
        "label",
        "exported",
        "screenOrientation",
        APP_ID,
        "1",
        "0.1-beta",
        "23",
        "android.permission.INTERNET",
        APP_NAME,
        ".MainActivity",
        "true",
        "portrait",
        "android.intent.action.MAIN",
        "android.intent.category.LAUNCHER",
    ]
    pool = StringPool(strings)
    idx = pool.idx
    res_ids = {
        "label": 0x01010001,
        "name": 0x01010003,
        "exported": 0x01010010,
        "screenOrientation": 0x0101001E,
        "minSdkVersion": 0x0101020C,
        "versionCode": 0x0101021B,
        "versionName": 0x0101021C,
        "targetSdkVersion": 0x01010270,
    }
    resource_map = [res_ids.get(value, 0) for value in pool.values]

    def node_header(kind, size):
        return struct.pack("<HHIII", kind, 16, size, 0, 0xFFFFFFFF)

    def typed(dtype, data):
        return struct.pack("<HBBI", 8, 0, dtype, data)

    def attr(name, raw=None, dtype=0x03, data=None, ns=android_uri):
        ns_idx = idx(ns) if ns else 0xFFFFFFFF
        raw_idx = idx(raw) if raw is not None else 0xFFFFFFFF
        data_value = idx(raw) if data is None and dtype == 0x03 else data
        return struct.pack("<III", ns_idx, idx(name), raw_idx) + typed(dtype, data_value)

    def start(name, attrs=None, ns=None):
        attrs = attrs or []
        ext = struct.pack("<IIHHHHHH", idx(ns) if ns else 0xFFFFFFFF, idx(name), 20, 20, len(attrs), 0, 0, 0)
        size = 16 + 20 + len(attrs) * 20
        return node_header(0x0102, size) + ext + b"".join(attrs)

    def end(name, ns=None):
        size = 24
        ext = struct.pack("<II", idx(ns) if ns else 0xFFFFFFFF, idx(name))
        return node_header(0x0103, size) + ext

    def start_ns():
        size = 24
        ext = struct.pack("<II", idx("android"), idx(android_uri))
        return node_header(0x0100, size) + ext

    def end_ns():
        size = 24
        ext = struct.pack("<II", idx("android"), idx(android_uri))
        return node_header(0x0101, size) + ext

    body = bytearray()
    body += pool.build()
    body += chunk(0x0180, 8, b"".join(struct.pack("<I", item) for item in resource_map))
    body += start_ns()
    body += start(
        "manifest",
        [
            attr("package", APP_ID, ns=None),
            attr("versionCode", "1", 0x10, 1),
            attr("versionName", "0.1-beta"),
        ],
    )
    body += start(
        "uses-sdk",
        [
            attr("minSdkVersion", "23", 0x10, 23),
            attr("targetSdkVersion", "23", 0x10, 23),
        ],
    )
    body += end("uses-sdk")
    body += start("uses-permission", [attr("name", "android.permission.INTERNET")])
    body += end("uses-permission")
    body += start("application", [attr("label", APP_NAME)])
    body += start(
        "activity",
        [
            attr("name", ".MainActivity"),
            attr("exported", "true", 0x12, 0xFFFFFFFF),
            attr("screenOrientation", "portrait", 0x10, 1),
        ],
    )
    body += start("intent-filter")
    body += start("action", [attr("name", "android.intent.action.MAIN")])
    body += end("action")
    body += start("category", [attr("name", "android.intent.category.LAUNCHER")])
    body += end("category")
    body += end("intent-filter")
    body += end("activity")
    body += end("application")
    body += end("manifest")
    body += end_ns()
    return chunk(0x0003, 8, bytes(body))


class DexBuilder:
    def __init__(self):
        self.strings = set()
        self.types = set()
        self.protos = []
        self.methods = []
        self.class_name = "Lcom/growthjournal/beta/MainActivity;"
        self.source_file = "MainActivity.java"
        for item in [
            self.class_name,
            "Landroid/app/Activity;",
            "Landroid/content/Context;",
            "Landroid/os/Bundle;",
            "Landroid/view/View;",
            "Landroid/webkit/WebSettings;",
            "Landroid/webkit/WebView;",
            "Landroid/webkit/WebViewClient;",
            "Ljava/lang/Object;",
            "Ljava/lang/String;",
            "V",
            "Z",
            "I",
        ]:
            self.add_type(item)
        for item in ["<init>", "onCreate", "requestWindowFeature", "setContentView", "getSettings", "setJavaScriptEnabled", "setDomStorageEnabled", "setAllowFileAccess", "setAllowContentAccess", "setWebViewClient", "loadUrl", self.source_file, "file:///android_asset/index.html"]:
            self.add_string(item)

    def add_string(self, value):
        self.strings.add(value)

    def add_type(self, desc):
        self.types.add(desc)
        self.add_string(desc)

    def proto(self, ret, params=()):
        self.add_type(ret)
        for item in params:
            self.add_type(item)
        self.add_string(self.shorty(ret, params))
        proto = (ret, tuple(params))
        if proto not in self.protos:
            self.protos.append(proto)
        return proto

    def shorty(self, ret, params=()):
        def char(desc):
            return desc if len(desc) == 1 else "L"
        return char(ret) + "".join(char(item) for item in params)

    def method(self, cls, name, ret, params=()):
        self.add_type(cls)
        self.add_string(name)
        proto = self.proto(ret, params)
        method = (cls, name, proto)
        if method not in self.methods:
            self.methods.append(method)
        return method

    def prepare(self):
        self.method("Landroid/app/Activity;", "<init>", "V")
        self.method("Landroid/app/Activity;", "onCreate", "V", ("Landroid/os/Bundle;",))
        self.method("Landroid/app/Activity;", "requestWindowFeature", "Z", ("I",))
        self.method("Landroid/app/Activity;", "setContentView", "V", ("Landroid/view/View;",))
        self.method("Landroid/webkit/WebView;", "<init>", "V", ("Landroid/content/Context;",))
        self.method("Landroid/webkit/WebView;", "getSettings", "Landroid/webkit/WebSettings;")
        self.method("Landroid/webkit/WebSettings;", "setJavaScriptEnabled", "V", ("Z",))
        self.method("Landroid/webkit/WebSettings;", "setDomStorageEnabled", "V", ("Z",))
        self.method("Landroid/webkit/WebSettings;", "setAllowFileAccess", "V", ("Z",))
        self.method("Landroid/webkit/WebSettings;", "setAllowContentAccess", "V", ("Z",))
        self.method("Landroid/webkit/WebViewClient;", "<init>", "V")
        self.method("Landroid/webkit/WebView;", "setWebViewClient", "V", ("Landroid/webkit/WebViewClient;",))
        self.method("Landroid/webkit/WebView;", "loadUrl", "V", ("Ljava/lang/String;",))
        self.method(self.class_name, "<init>", "V")
        self.method(self.class_name, "onCreate", "V", ("Landroid/os/Bundle;",))

        self.string_list = sorted(self.strings)
        self.string_idx = {v: i for i, v in enumerate(self.string_list)}
        self.type_list = sorted(self.types, key=lambda t: self.string_idx[t])
        self.type_idx = {v: i for i, v in enumerate(self.type_list)}
        self.protos.sort(key=lambda p: (self.type_idx[p[0]], [self.type_idx[x] for x in p[1]]))
        self.proto_idx = {v: i for i, v in enumerate(self.protos)}
        self.methods.sort(key=lambda m: (self.type_idx[m[0]], self.string_idx[m[1]], self.proto_idx[m[2]]))
        self.method_idx = {v: i for i, v in enumerate(self.methods)}

    def ins_invoke(self, op, method, regs):
        count = len(regs)
        padded = list(regs) + [0] * (5 - count)
        c, d, e, f, g = padded[:5]
        first = op | (g << 8) | (count << 12)
        third = c | (d << 4) | (e << 8) | (f << 12)
        return [first, self.method_idx[method], third]

    def code_item(self, registers, ins_size, outs_size, insns):
        data = struct.pack("<HHHHII", registers, ins_size, outs_size, 0, 0, len(insns))
        data += b"".join(struct.pack("<H", item) for item in insns)
        return align(data, 4)

    def constructor_code(self):
        m = self.method("Landroid/app/Activity;", "<init>", "V")
        insns = []
        insns += self.ins_invoke(0x70, m, [0])
        insns += [0x000E]
        return self.code_item(1, 1, 1, insns)

    def on_create_code(self):
        activity_request = self.method("Landroid/app/Activity;", "requestWindowFeature", "Z", ("I",))
        activity_on_create = self.method("Landroid/app/Activity;", "onCreate", "V", ("Landroid/os/Bundle;",))
        webview_init = self.method("Landroid/webkit/WebView;", "<init>", "V", ("Landroid/content/Context;",))
        get_settings = self.method("Landroid/webkit/WebView;", "getSettings", "Landroid/webkit/WebSettings;")
        set_js = self.method("Landroid/webkit/WebSettings;", "setJavaScriptEnabled", "V", ("Z",))
        set_dom = self.method("Landroid/webkit/WebSettings;", "setDomStorageEnabled", "V", ("Z",))
        set_file = self.method("Landroid/webkit/WebSettings;", "setAllowFileAccess", "V", ("Z",))
        set_content = self.method("Landroid/webkit/WebSettings;", "setAllowContentAccess", "V", ("Z",))
        client_init = self.method("Landroid/webkit/WebViewClient;", "<init>", "V")
        set_client = self.method("Landroid/webkit/WebView;", "setWebViewClient", "V", ("Landroid/webkit/WebViewClient;",))
        load_url = self.method("Landroid/webkit/WebView;", "loadUrl", "V", ("Ljava/lang/String;",))
        set_view = self.method("Landroid/app/Activity;", "setContentView", "V", ("Landroid/view/View;",))
        webview_type = self.type_idx["Landroid/webkit/WebView;"]
        client_type = self.type_idx["Landroid/webkit/WebViewClient;"]
        url_string = self.string_idx["file:///android_asset/index.html"]

        insns = []
        insns += [0x1012]  # const/4 v0, #1
        insns += self.ins_invoke(0x6E, activity_request, [3, 0])
        insns += self.ins_invoke(0x6F, activity_on_create, [3, 4])
        insns += [0x0022, webview_type]  # new-instance v0, WebView
        insns += self.ins_invoke(0x70, webview_init, [0, 3])
        insns += self.ins_invoke(0x6E, get_settings, [0])
        insns += [0x010C]  # move-result-object v1
        insns += [0x1212]  # const/4 v2, #1
        insns += self.ins_invoke(0x6E, set_js, [1, 2])
        insns += self.ins_invoke(0x6E, set_dom, [1, 2])
        insns += self.ins_invoke(0x6E, set_file, [1, 2])
        insns += self.ins_invoke(0x6E, set_content, [1, 2])
        insns += [0x0122, client_type]  # new-instance v1, WebViewClient
        insns += self.ins_invoke(0x70, client_init, [1])
        insns += self.ins_invoke(0x6E, set_client, [0, 1])
        insns += [0x011A, url_string]  # const-string v1, url
        insns += self.ins_invoke(0x6E, load_url, [0, 1])
        insns += self.ins_invoke(0x6E, set_view, [3, 0])
        insns += [0x000E]
        return self.code_item(5, 2, 2, insns)

    def build(self):
        self.prepare()
        header_size = 112
        string_ids_off = header_size
        type_ids_off = string_ids_off + len(self.string_list) * 4
        proto_ids_off = type_ids_off + len(self.type_list) * 4
        method_ids_off = proto_ids_off + len(self.protos) * 12
        class_defs_off = method_ids_off + len(self.methods) * 8
        data_off = class_defs_off + 32
        data = bytearray()

        string_offsets = []
        for value in self.string_list:
            string_offsets.append(data_off + len(data))
            raw = value.encode("utf-8")
            data += uleb(len(value)) + raw + b"\0"

        data = bytearray(align(bytes(data), 4))
        type_list_offsets = {}
        for proto in self.protos:
            params = proto[1]
            if not params:
                continue
            key = params
            if key in type_list_offsets:
                continue
            type_list_offsets[key] = data_off + len(data)
            data += struct.pack("<I", len(params))
            for item in params:
                data += struct.pack("<H", self.type_idx[item])
            data = bytearray(align(bytes(data), 4))

        constructor_method = self.method(self.class_name, "<init>", "V")
        on_create_method = self.method(self.class_name, "onCreate", "V", ("Landroid/os/Bundle;",))
        constructor_code_off = data_off + len(data)
        data += self.constructor_code()
        on_create_code_off = data_off + len(data)
        data += self.on_create_code()

        class_data_off = data_off + len(data)
        direct_idx = self.method_idx[constructor_method]
        virtual_idx = self.method_idx[on_create_method]
        class_data = bytearray()
        class_data += uleb(0) + uleb(0) + uleb(1) + uleb(1)
        class_data += uleb(direct_idx) + uleb(0x0001) + uleb(constructor_code_off)
        class_data += uleb(virtual_idx) + uleb(0x0004) + uleb(on_create_code_off)
        data += class_data
        data = bytearray(align(bytes(data), 4))

        map_off = data_off + len(data)
        map_items = [
            (0x0000, 1, 0),
            (0x0001, len(self.string_list), string_ids_off),
            (0x0002, len(self.type_list), type_ids_off),
            (0x0003, len(self.protos), proto_ids_off),
            (0x0005, len(self.methods), method_ids_off),
            (0x0006, 1, class_defs_off),
            (0x1000, 1, map_off),
            (0x1001, len(type_list_offsets), next(iter(type_list_offsets.values())) if type_list_offsets else 0),
            (0x2000, 1, class_data_off),
            (0x2001, 2, constructor_code_off),
            (0x2002, len(self.string_list), string_offsets[0]),
        ]
        map_items.sort(key=lambda item: item[2])
        data += struct.pack("<I", len(map_items))
        for typ, size, off in map_items:
            data += struct.pack("<HHII", typ, 0, size, off)
        file_size = data_off + len(data)

        string_ids = b"".join(struct.pack("<I", off) for off in string_offsets)
        type_ids = b"".join(struct.pack("<I", self.string_idx[item]) for item in self.type_list)
        proto_ids = bytearray()
        for ret, params in self.protos:
            proto_ids += struct.pack("<III", self.string_idx[self.shorty(ret, params)], self.type_idx[ret], type_list_offsets.get(params, 0))

        method_ids = bytearray()
        for cls, name, proto in self.methods:
            method_ids += struct.pack("<HHI", self.type_idx[cls], self.proto_idx[proto], self.string_idx[name])

        class_def = struct.pack(
            "<IIIIIIII",
            self.type_idx[self.class_name],
            0x0001 | 0x0020,
            self.type_idx["Landroid/app/Activity;"],
            0,
            self.string_idx[self.source_file],
            0,
            class_data_off,
            0,
        )

        header = bytearray(112)
        header[0:8] = b"dex\n035\0"
        struct.pack_into(
            "<I20sIIIIIIIIIIIIIIIIIIII",
            header,
            8,
            0,
            b"\0" * 20,
            file_size,
            112,
            0x12345678,
            0,
            0,
            map_off,
            len(self.string_list),
            string_ids_off,
            len(self.type_list),
            type_ids_off,
            len(self.protos),
            proto_ids_off,
            0,
            0,
            len(self.methods),
            method_ids_off,
            1,
            class_defs_off,
            len(data),
            data_off,
        )
        dex = bytes(header) + string_ids + type_ids + bytes(proto_ids) + bytes(method_ids) + class_def + bytes(data)
        sig = hashlib.sha1(dex[32:]).digest()
        dex = dex[:12] + sig + dex[32:]
        checksum = zlib.adler32(dex[12:]) & 0xFFFFFFFF
        dex = dex[:8] + struct.pack("<I", checksum) + dex[12:]
        return dex


def copy_assets(stage):
    for name in ["index.html", "app.js", "styles.css"]:
        shutil.copy2(ROOT / name, stage / "assets" / name)
    shutil.copytree(ROOT / "assets", stage / "assets" / "assets", dirs_exist_ok=True)


def apk_entries(stage):
    for path in sorted(stage.rglob("*")):
        if path.is_file():
            yield path, path.relative_to(stage).as_posix()


def find_build_tool(name):
    matches = sorted(BUILD_TOOLS.glob(f"*/{name}"))
    return matches[-1] if matches else None


def java_home():
    current = Path(os.environ.get("JAVA_HOME", ""))
    if (current / "bin" / "java").exists():
        return current
    if (LOCAL_JDK_HOME / "bin" / "java").exists():
        return LOCAL_JDK_HOME
    if (LOCAL_JAVA_HOME / "bin" / "java").exists():
        return LOCAL_JAVA_HOME
    return Path("")


def build_classes_dex(stage):
    javac = LOCAL_JDK_HOME / "bin" / "javac"
    d8 = find_build_tool("d8")
    main_activity = JAVA_SRC / "com" / "growthjournal" / "beta" / "MainActivity.java"
    if javac.exists() and d8 and ANDROID_JAR.exists() and main_activity.exists():
        classes_dir = stage / "java-classes"
        dex_dir = stage / "dex"
        classes_dir.mkdir(parents=True, exist_ok=True)
        dex_dir.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [
                str(javac),
                "-source",
                "8",
                "-target",
                "8",
                "-classpath",
                str(ANDROID_JAR),
                "-d",
                str(classes_dir),
                str(main_activity),
            ],
            check=True,
        )
        env = os.environ.copy()
        home = java_home()
        if home:
            env["JAVA_HOME"] = str(home)
            env["PATH"] = f"{home / 'bin'}{os.pathsep}{env.get('PATH', '')}"
        class_files = [str(path) for path in classes_dir.rglob("*.class")]
        subprocess.run(
            [
                str(d8),
                "--min-api",
                "23",
                "--lib",
                str(ANDROID_JAR),
                "--output",
                str(dex_dir),
                *class_files,
            ],
            check=True,
            env=env,
        )
        shutil.copy2(dex_dir / "classes.dex", stage / "classes.dex")
        return

    (stage / "classes.dex").write_bytes(DexBuilder().build())


def build_unsigned_apk(stage):
    aapt2 = find_build_tool("aapt2")
    if aapt2 and ANDROID_JAR.exists() and ANDROID_MANIFEST.exists():
        link_args = [
            str(aapt2),
            "link",
            "-I",
            str(ANDROID_JAR),
            "--manifest",
            str(ANDROID_MANIFEST),
            "-o",
            str(APK_UNSIGNED),
        ]
        if ANDROID_RES.exists():
            compiled_res = stage / "compiled-res.zip"
            subprocess.run([str(aapt2), "compile", "--dir", str(ANDROID_RES), "-o", str(compiled_res)], check=True)
            link_args.extend(["-R", str(compiled_res)])
        subprocess.run(
            link_args,
            check=True,
        )
        with zipfile.ZipFile(APK_UNSIGNED, "a", compression=zipfile.ZIP_DEFLATED) as zf:
            zf.write(stage / "classes.dex", "classes.dex")
            for path, arcname in apk_entries(stage / "assets"):
                zf.write(path, f"assets/{arcname}")
        return

    (stage / "AndroidManifest.xml").write_bytes(build_manifest())
    with zipfile.ZipFile(APK_UNSIGNED, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for path, arcname in apk_entries(stage):
            zf.write(path, arcname)


def wrap_jar_line(line):
    raw = line.encode("utf-8")
    if len(raw) <= 72:
        return line + "\r\n"
    chunks = []
    first = raw[:72]
    chunks.append(first.decode("utf-8", "ignore") + "\r\n")
    rest = raw[72:]
    while rest:
        part = rest[:71]
        chunks.append(" " + part.decode("utf-8", "ignore") + "\r\n")
        rest = rest[71:]
    return "".join(chunks)


def manifest_section(name, payload):
    digest = base64.b64encode(hashlib.sha1(payload).digest()).decode("ascii")
    return wrap_jar_line(f"Name: {name}") + wrap_jar_line(f"SHA1-Digest: {digest}") + "\r\n"


def sign_apk(stage):
    work = SIGNING_DIR
    work.mkdir(parents=True, exist_ok=True)
    key = work / "beta-key.pem"
    cert = work / "beta-cert.pem"
    sf = work / "CERT.SF"
    rsa = work / "CERT.RSA"
    if not key.exists():
        subprocess.run(["openssl", "genrsa", "-out", str(key), "2048"], check=True)
        subprocess.run(["openssl", "req", "-new", "-x509", "-key", str(key), "-out", str(cert), "-days", "3650", "-subj", "/CN=Growth Journal Beta/"], check=True)

    zipalign = find_build_tool("zipalign")
    apksigner = find_build_tool("apksigner")
    home = java_home()
    if zipalign and apksigner and (home / "bin" / "java").exists():
        pk8 = work / "beta-key.pk8"
        aligned = OUT / "growth-journal-beta-aligned.apk"
        subprocess.run(["openssl", "pkcs8", "-topk8", "-outform", "DER", "-nocrypt", "-in", str(key), "-out", str(pk8)], check=True)
        subprocess.run([str(zipalign), "-p", "-f", "4", str(APK_UNSIGNED), str(aligned)], check=True)
        env = os.environ.copy()
        env["JAVA_HOME"] = str(home)
        env["PATH"] = f"{home / 'bin'}{os.pathsep}{env.get('PATH', '')}"
        subprocess.run(
            [
                str(apksigner),
                "sign",
                "--key",
                str(pk8),
                "--cert",
                str(cert),
                "--out",
                str(APK_SIGNED),
                str(aligned),
            ],
            check=True,
            env=env,
        )
        return

    payloads = []
    with zipfile.ZipFile(APK_UNSIGNED, "r") as zf:
        for info in zf.infolist():
            if info.filename.startswith("META-INF/"):
                continue
            payloads.append((info.filename, zf.read(info.filename)))

    main_attrs = "Manifest-Version: 1.0\r\nCreated-By: Codex APK Builder\r\n\r\n"
    sections = "".join(manifest_section(name, payload) for name, payload in payloads)
    manifest_mf = main_attrs + sections
    sf_main = "Signature-Version: 1.0\r\nCreated-By: Codex APK Builder\r\n"
    sf_main += "SHA1-Digest-Manifest: " + base64.b64encode(hashlib.sha1(manifest_mf.encode("utf-8")).digest()).decode("ascii") + "\r\n"
    sf_main += "SHA1-Digest-Manifest-Main-Attributes: " + base64.b64encode(hashlib.sha1(main_attrs.encode("utf-8")).digest()).decode("ascii") + "\r\n\r\n"
    sf_sections = []
    for section in sections.split("\r\n\r\n"):
        if section:
            digest = base64.b64encode(hashlib.sha1((section + "\r\n\r\n").encode("utf-8")).digest()).decode("ascii")
            name_line = section.split("\r\n", 1)[0]
            sf_sections.append(name_line + "\r\nSHA1-Digest: " + digest + "\r\n\r\n")
    cert_sf = sf_main + "".join(sf_sections)
    sf.write_text(cert_sf, encoding="utf-8")
    subprocess.run(["openssl", "smime", "-sign", "-binary", "-noattr", "-in", str(sf), "-signer", str(cert), "-inkey", str(key), "-outform", "DER", "-out", str(rsa)], check=True)

    with zipfile.ZipFile(APK_SIGNED, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("META-INF/MANIFEST.MF", manifest_mf)
        zf.writestr("META-INF/CERT.SF", cert_sf)
        zf.write(rsa, "META-INF/CERT.RSA")
        with zipfile.ZipFile(APK_UNSIGNED, "r") as unsigned:
            for info in unsigned.infolist():
                zf.writestr(info, unsigned.read(info.filename))


def build():
    if OUT.exists():
        shutil.rmtree(OUT)
    stage = OUT / "stage"
    (stage / "assets").mkdir(parents=True)
    build_classes_dex(stage)
    copy_assets(stage)
    build_unsigned_apk(stage)
    sign_apk(stage)
    print(APK_SIGNED)
    print(f"{APK_SIGNED.stat().st_size / 1024 / 1024:.2f} MB")


if __name__ == "__main__":
    build()
