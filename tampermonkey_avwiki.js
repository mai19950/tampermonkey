// ==UserScript==
// @name         AV-Wiki Copy Post Meta
// @namespace    mai19950
// @version      1.3
// @match        https://av-wiki.net/*
// @grant        GM_setClipboard
// @run-at       document-idle
// @downloadURL  https://github.com/mai19950/tampermonkey/raw/main/tampermonkey_avwiki.js
// @updateURL    https://github.com/mai19950/tampermonkey/raw/main/tampermonkey_avwiki.js
// ==/UserScript==

(() => {
  const getText = selector =>
    document.querySelector(selector)?.textContent.trim() || ''

  const getFirstText = selector =>
    [...(document.querySelector(selector)?.childNodes || [])]
      .find(node => node.nodeType === Node.TEXT_NODE)?.textContent.trim() || ''

  const getSrc = selector =>
    document.querySelector(selector)?.src?.split('?')[0] || ''

  const createButton = (text, bottom, color, callback) => {
    const button = document.createElement('button')
    button.textContent = text

    Object.assign(button.style, {
      position: 'fixed',
      right: '20px',
      bottom,
      zIndex: 99999,
      padding: '10px 18px',
      border: 'none',
      borderRadius: '6px',
      background: color,
      color: '#fff',
      cursor: 'pointer',
      fontSize: '14px'
    })

    button.addEventListener('click', callback)
    document.body.appendChild(button)

    return button
  }

  const copyButton = createButton('复制番号', '20px', '#1677ff', () => {
    const result = [...document.querySelectorAll('.archive-list .post-meta>li:nth-child(3)')]
      .map(el => el.textContent.trim())
      .join(',')

    GM_setClipboard(result)
    copyButton.textContent = `已复制 ${result ? result.split(',').length : 0} 条`

    setTimeout(() => copyButton.textContent = '复制番号', 2000)
  })

  const jsonButton = createButton('复制 JSON', '65px', '#16a34a', () => {
    const cover = getSrc('.article-thumbnail img')

    const data = {
      link: location.href,
      hash: getText('.dltable dd:nth-of-type(7)'),
      desc: getFirstText('.entry-title'),
      cover,
      thumb: cover.replace('jp.jpg', 'js.jpg').replace('pl.jpg', 'ps.jpg'),
      title: getText('.dltable dd:nth-of-type(5)'),
      date: getText('.dltable dd:last-child')
    }

    GM_setClipboard(JSON.stringify(data))
    jsonButton.textContent = 'JSON 已复制'

    setTimeout(() => jsonButton.textContent = '复制 JSON', 2000)
  })
})()
