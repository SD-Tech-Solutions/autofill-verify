// ==UserScript==
// @name         Autofill Option Inspector (Menu Command) - OSINT Style
// @namespace    http://tampermonkey.net/
// @version      2.9
// @description  FINAL: Uses OSINT formatting and positions the popup in the top-right corner, with updated title.
// @author       Kyle
// @match        *://*/*
// @grant        GM.registerMenuCommand
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    const SCRIPT_VERSION = '2.9'; // Incrementing version for the change
    const PANEL_ID = 'autofill-inspector-panel';

    const COLOR_BACKGROUND = '#333';
    const COLOR_TEXT = '#fff';
    const COLOR_ACCENT = '#ff6b6b';
    const COLOR_LINK = '#9cf';


    // --- 1. Core Logic to Collect Autofill Data ---
    function getAutofillAttributes() {
        const formElements = document.querySelectorAll('input, textarea, select');
        let autofillInfo = [];

        formElements.forEach(element => {
            const autocompleteValue = element.getAttribute('autocomplete');
            const typeValue = element.getAttribute('type');

            const primaryId = element.name || element.id || element.tagName.toLowerCase();
            const autofill = autocompleteValue ? `"${autocompleteValue}"` : '(Not Set)';

            let elementDetails = element.tagName.toLowerCase();
            if (element.id) elementDetails += `#${element.id}`;
            if (element.name) elementDetails += ` [name="${element.name}"]`;
            if (typeValue) elementDetails += ` (type: ${typeValue})`;

            autofillInfo.push({
                primaryId: primaryId.toUpperCase(),
                autofill: autofill,
                details: elementDetails,
                isHighlighted: (element.type === 'hidden' || element.type === 'password')
            });
        });

        const forms = document.querySelectorAll('form');
        forms.forEach((form, index) => {
            const formAutocomplete = form.getAttribute('autocomplete');
            if (formAutocomplete) {
                let formDetails = `Form #${index + 1}`;
                if (form.id) formDetails += `#${form.id}`;

                autofillInfo.push({
                    primaryId: `FORM ${form.id || index + 1} GLOBAL SETTING`,
                    autofill: formAutocomplete,
                    details: formDetails,
                    isHighlighted: (formAutocomplete.toLowerCase() === 'off')
                });
            }
        });

        return autofillInfo;
    }

    // --- 2. Panel Creation and Display ---
    function displayAutofillPanel() {
        const data = getAutofillAttributes();

        const existingPanel = document.getElementById(PANEL_ID);
        if (existingPanel) existingPanel.remove();

        const modal = document.createElement('div');
        modal.id = PANEL_ID;
        modal.style.position = 'fixed';
        modal.style.top = '10px';
        modal.style.right = '10px';
        modal.style.left = 'auto';
        modal.style.transform = 'none';

        modal.style.backgroundColor = COLOR_BACKGROUND;
        modal.style.color = COLOR_TEXT;
        modal.style.padding = '20px';
        modal.style.border = '2px solid #fff';
        modal.style.borderRadius = '10px';
        modal.style.zIndex = '100000';
        modal.style.maxWidth = '450px';
        modal.style.maxHeight = '80vh';
        modal.style.textAlign = 'left';
        modal.style.fontFamily = 'Arial, sans-serif';
        modal.style.cursor = 'move';
        modal.style.overflowY = 'auto';

        const content = document.createElement('div');
        content.style.fontFamily = 'Arial, sans-serif';
        content.style.marginTop = '30px';

        let listContent = '';

        // Changed H3 text as requested
        listContent += `<h3 style="margin-top:0;color:${COLOR_TEXT};">Autofill Verify & Inspect</h3>`;
        // Removed the script version from here, as it was a minor detail that could clutter the main view.
        listContent += `<p style="margin-bottom:10px; margin-top: -15px;">Found ${data.length} form elements on the page.</p>`;

        data.forEach(item => {
            const highlightColor = item.isHighlighted ? COLOR_ACCENT : COLOR_TEXT;
            const icon = item.isHighlighted ? '🚨' : '👉';

            listContent += `<p style="margin-top:15px; margin-bottom: 0px; padding-bottom: 0;">`;
            listContent += `<strong style="font-size: 15px; color: ${highlightColor};">${icon} ${item.primaryId}</strong>`;
            listContent += `</p>`;

            listContent += `<p style="margin-top: 5px; margin-bottom: 0px; margin-left: 10px;">`;
            listContent += `Autofill: <strong style="font-family:Courier New,monospace; color:${COLOR_LINK};">${item.autofill.toUpperCase()}</strong>`;
            listContent += `</p>`;

            listContent += `<p style="margin-top: 5px; margin-bottom: 0px; margin-left: 20px; font-size: 11px; opacity: 0.7;">`;
            listContent += `Element: ${item.details}`;
            listContent += `</p>`;
        });

        content.innerHTML = listContent;
        modal.appendChild(content);

        var closeBtn = document.createElement('button');
        closeBtn.innerHTML = '×';
        closeBtn.style.position = 'absolute';
        closeBtn.style.top = '5px';
        closeBtn.style.right = '10px';
        closeBtn.style.background = 'none';
        closeBtn.style.border = 'none';
        closeBtn.style.color = COLOR_TEXT;
        closeBtn.style.fontSize = '28px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.lineHeight = '1';
        closeBtn.style.padding = '0';
        closeBtn.style.width = '30px';
        closeBtn.style.height = '30px';
        closeBtn.onmouseover = function() { this.style.opacity = '0.7' };
        closeBtn.onmouseout = function() { this.style.opacity = '1' };
        closeBtn.onclick = function(e) {
            e.stopPropagation();
            document.body.removeChild(modal);
            document.onmousemove = null;
            document.onmouseup = null;
        };
        modal.appendChild(closeBtn);

        var dragInfo = { isDragging: false, offsetX: 0, offsetY: 0 };
        modal.onmousedown = function(e) {
            if (e.target === closeBtn || e.target.tagName === 'A' || e.target.tagName === 'STRONG') return;
            dragInfo.isDragging = true;
            dragInfo.offsetX = e.clientX - modal.offsetLeft;
            dragInfo.offsetY = e.clientY - modal.offsetTop;
            modal.style.transform = 'none';
        };
        document.onmousemove = function(e) {
            if (dragInfo.isDragging) {
                modal.style.left = e.clientX - dragInfo.offsetX + 'px';
                modal.style.top = e.clientY - dragInfo.offsetY + 'px';
            }
        };
        document.onmouseup = function() { dragInfo.isDragging = false };

        document.body.appendChild(modal);
    }

    if (typeof GM.registerMenuCommand !== 'undefined') {
        GM.registerMenuCommand('🔎 Inspect Autofill Attributes', displayAutofillPanel);
    }
})();