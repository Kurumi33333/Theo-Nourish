"""Optional: pip install playwright; playwright install chromium; export Expo Web first."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
out = root / "docs/previews"
out.mkdir(parents=True, exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(root / "apps/mobile/dist")))
Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--disable-dev-shm-usage","--no-sandbox"])
    for width,height,device in [(390,844,"mobile"),(1024,768,"tablet")]:
        page=browser.new_page(viewport={"width":width,"height":height}, device_scale_factor=1,timezone_id="Asia/Shanghai")
        errors=[]
        page.on("pageerror",lambda error: errors.append(str(error)))
        page.goto(f"http://127.0.0.1:{server.server_port}",wait_until="networkidle")
        page.get_by_text("今日食札",exact=True).wait_for(timeout=20000)
        page.screenshot(path=out / f"{device}.png")
        for label in ["推荐","记录"]:
            page.get_by_text(label,exact=True).click()
            if label=="推荐":
                page.get_by_text("当季灵感",exact=True).wait_for()
                if device=="mobile": page.screenshot(path=out / "discover.png")
                page.get_by_text("燕麦",exact=False).first.click()
        page.get_by_label("当前餐次的临时笔记").wait_for()
        if device=="mobile": page.screenshot(path=out / "journal.png")
        page.get_by_label("当前餐次的临时笔记").fill("临时示例")
        page.get_by_text("今日",exact=True).click()
        page.get_by_text("本次草稿",exact=True).wait_for()
        page.get_by_text("分析",exact=True).click()
        page.get_by_role("button",name="月",exact=True).click()
        page.get_by_text("这一月，留白。",exact=True).wait_for()
        if device=="mobile": page.screenshot(path=out / "analysis.png")
        page.get_by_text("我的",exact=True).click()
        page.get_by_text("展开",exact=True).click()
        page.get_by_text("草稿只在内存中保留",exact=False).wait_for()
        if device=="mobile": page.screenshot(path=out / "me.png")
        page.get_by_text("记录",exact=True).click()
        page.get_by_text("清空草稿",exact=True).click()
        assert page.get_by_label("当前餐次的临时笔记").input_value() == ""
        assert not errors,errors
        print(f"{device}: five routes, draft, ingredient and privacy interactions passed",flush=True)
        page.close()
    browser.close()
server.shutdown()
