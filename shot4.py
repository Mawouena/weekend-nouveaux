from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    m=b.new_page(viewport={'width':390,'height':844}); errs=[]; m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto('file:///home/claude/site/index.html'); m.wait_for_timeout(800)
    m.screenshot(path='/tmp/m1.png'); m.evaluate('window.scrollTo(0,800)'); m.wait_for_timeout(300); m.screenshot(path='/tmp/m2.png')
    print(errs, m.evaluate('document.documentElement.scrollWidth'))
    d=b.new_page(viewport={'width':1280,'height':800}); d.goto('file:///home/claude/site/index.html'); d.wait_for_timeout(1500); d.screenshot(path='/tmp/d1.png')
    b.close()
