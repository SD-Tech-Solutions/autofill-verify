# 🕵️ Autofill Verify & Inspect

A specialized **Tampermonkey** utility designed for security researchers, OSINT (Open Source Intelligence) investigators, and privacy-conscious users. This script allows you to instantly visualize every form field on a webpage, revealing exactly what data is being requested for autofill—even in fields that are hidden from the naked eye.



## 🌟 Key Features

* **Universal Field Detection:** Captures every `<input>`, `<select>`, and `<textarea>` on the page.
* **Security Highlighting:** Automatically flags potentially sensitive fields (like Passwords) or deceptive fields (Hidden inputs) with a 🚨 emoji and red text.
* **Deception Discovery:** Identifies fields where developers have set `autocomplete="off"`, helping you verify if your browser is respecting those privacy settings.
* **OSINT-Style Interface:** Uses a compact, high-contrast, draggable dark-mode popup inspired by professional OSINT tools.
* **Minimal Footprint:** No persistent buttons on the UI; it only runs when triggered via the Tampermonkey menu command.

## 🚀 Installation

1.  Ensure you have the [Tampermonkey](https://www.tampermonkey.net/) extension installed in your browser (Brave, Chrome, Firefox, or Edge).
2.  Open your Tampermonkey Dashboard.
3.  Click the **Create a New Script** (plus icon) tab.
4.  Copy the entire code from your script file and paste it into the editor.
5.  Press `Ctrl + S` (or File > Save) to save the script.

## 🛠️ How to Use

1.  Navigate to any webpage with a form (e.g., a registration page or checkout).
2.  Click the **Tampermonkey icon** in your browser's extension bar.
3.  Look for the **Autofill Option Inspector** script name.
4.  Click the menu command: **🔎 Inspect Autofill Attributes**.
5.  A draggable panel will appear in the top-right corner showing the field names, their requested autofill type, and technical DOM details.

## 📖 Deep Dive: Understanding Autofill Values

Websites use specific tokens in the `autocomplete` attribute to tell your browser which piece of saved data to insert. Understanding these is key to identifying "shadow" data collection.

| Token | Meaning | OSINT Significance |
| :--- | :--- | :--- |
| `name` / `given-name` | Full name or First name | Basic identity verification. |
| `email` | Email address | Primary account identifier. |
| `tel` | Phone number | Often used for 2FA or tracking. |
| `cc-number` | Credit card number | High-value financial data. |
| `cc-csc` | Security Code (CVV) | Critical for unauthorized transactions. |
| `address-level1` | State or Province | Regional location tracking. |
| `address-level2` | City | Localized location tracking. |
| `postal-code` | Zip/Postal code | Micro-targeted location data. |
| `off` / `new-password` | Block Autofill | Often used to prevent password managers from working. |

## 📁 Technical Breakdown

### Formatting Logic
The script uses a structured `<p>` tag layout with aggressive inline resets to combat "Browser CSS Pollution." This ensures that the spacing remains tight and compact even on browsers with heavy default stylesheets like Brave.

### Data Attributes Tracked

| Attribute | Description |
| :--- | :--- |
| **Primary ID** | Prioritizes the `name` attribute, then `id`, providing the most human-readable name for the field. |
| **Autofill Value** | Displays the raw `autocomplete` attribute value (e.g., `cc-number`, `email`, `off`). |
| **Element Details** | Provides the raw HTML tag and specific selectors for developers/researchers. |

## ⚖️ License
This project is open-source. Feel free to modify and adapt it for your own research tools.

---
*Created by Kyle — [menu.thekylestyle.com](https://menu.thekylestyle.com)*