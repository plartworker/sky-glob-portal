import json, sys, urllib.request, uuid, pathlib
sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response
HOST = "api.cloudflare.com"; ACCOUNT = "b5ecd939e7167e4ddfe490be707a1bee"
SCRIPT = "human-polish"; ZONE = "41b8cdf6fcf8ccfcaf90484cdf022c95"; DOMAIN = "human.pbizk.com"

def call(method, path, data=None, ctype="application/json"):
    req = urllib.request.Request(f"https://{HOST}/client/v4{path}", data=data, method=method, headers={"Content-Type": ctype})
    add_surrogate_to_request(req, "custom.cloudflare-direct", allowed_hosts=[HOST])
    class NR(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a): raise RuntimeError("redirect refused")
    with urllib.request.build_opener(NR()).open(req, timeout=180) as r:
        return read_json_response(r)

# find or create KV namespace
ns_id = None
d = call("GET", f"/accounts/{ACCOUNT}/storage/kv/namespaces?per_page=100")
for ns in d.get("result") or []:
    if ns.get("title") == "human-polish":
        ns_id = ns["id"]; break
if not ns_id:
    d = call("POST", f"/accounts/{ACCOUNT}/storage/kv/namespaces", json.dumps({"title": "human-polish"}).encode())
    print("kv create", d.get("success"), d.get("errors"))
    ns_id = d["result"]["id"]
print("kv namespace", ns_id)

code = (pathlib.Path.home() / "workspace/human-polish/worker.js").read_text(encoding="utf-8")
boundary = "----human" + uuid.uuid4().hex
metadata = json.dumps({"main_module": "worker.js", "compatibility_date": "2026-12-17",
                       "bindings": [{"type": "kv_namespace", "name": "HUMAN_KV", "namespace_id": ns_id},
                                    {"type": "ai", "name": "AI"}]})
body = (f"--{boundary}\r\nContent-Disposition: form-data; name=\"metadata\"\r\nContent-Type: application/json\r\n\r\n{metadata}\r\n"
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"worker.js\"; filename=\"worker.js\"\r\nContent-Type: application/javascript+module\r\n\r\n{code}\r\n--{boundary}--\r\n").encode()
d = call("PUT", f"/accounts/{ACCOUNT}/workers/scripts/{SCRIPT}", body, f"multipart/form-data; boundary={boundary}")
print("upload", d.get("success"), d.get("errors"), (d.get("result") or {}).get("modified_on"))

payload = json.dumps({"hostname": DOMAIN, "service": SCRIPT, "environment": "production", "zone_id": ZONE}).encode()
try:
    d2 = call("PUT", f"/accounts/{ACCOUNT}/workers/domains", payload)
    print("domain", d2.get("success"), d2.get("errors"))
except Exception as e:
    print("domain err", e)
