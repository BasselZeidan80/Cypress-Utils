# 🚀 Cypress Utils

A collection of reusable Cypress utilities for **UI, mouse, touch, network, and assertions**.

---

## 📂 Installation

Install via npm:
```bash
npm install cypress-utils
```

Or with yarn:
```bash
yarn add cypress-utils
```

Then import what you need:
```javascript
import { clickWithRetry, doubleClick, swipe } from "cypress-utils";
```

---

## 🔧 Usage Examples

### ✅ UI
```javascript
clickWithRetry("#loginBtn");
typeAndEnter("#searchInput", "Books");
waitForVisible(".popup");
```

### 🖱 Mouse
```javascript
doubleClick(".item");
rightClick(".context-menu");
dragAndDrop("#drag", "#drop");
holdPress("#button", 2000);
```

### 📱 Touch
```javascript
longPress("#card", 3000);
```

### 🌐 Network
```javascript
interceptRequest("GET", "/api/data", "getData");
waitForApi("getData");
```

### 🔍 Assertions
```javascript
shouldHaveText("#title", "Welcome");
shouldContainText(".msg", "success");
shouldBeVisible(".modal");
shouldNotExist(".loading");
```

---

## 🎯 Features
- Modular utilities by category  
- Easy to import and extend  
- Compatible with any Cypress project  
- Community-friendly structure  

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!  
Feel free to fork this repo and submit a PR.

---

## 📜 License
This project is licensed under the MIT License.
