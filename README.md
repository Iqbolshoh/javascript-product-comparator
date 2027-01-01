# 🛒 Smart Product Comparator — JavaScript Product Comparator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)

A sleek, dark, glassmorphism **product comparison page** built with plain HTML, CSS and vanilla JavaScript. Three flagship phones sit side by side with their price in söm and key specs, and one click on **Select** marks your pick as the highlighted card.

## 📑 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 🃏 **Comparison cards** for iPhone 15, Samsung S24 and Pixel 8, each with a product image, price in söm and specs
- 📋 **Spec list** per device: rating, battery, storage, camera and chip
- ⭐ **Best-pick highlight**: the recommended card is enlarged with a green border
- 🖱 **One-click selection**: the **Select** button moves the highlight to that card and turns into **Selected ✓**
- 🎨 **Glassmorphism UI** on a dark radial gradient with a green-to-cyan accent
- ✨ **Hover effects**: cards lift and glow, images zoom in
- 📱 **Responsive grid**: three columns on desktop, one padded column below 900 px
- 🪶 **Zero dependencies**: no build step, no framework, just three files

## 📸 Screenshots

| 🖥 Desktop (first load) | ✅ iPhone 15 selected |
|---|---|
| ![Desktop view](screenshots/desktop.webp) | ![iPhone 15 selected](screenshots/desktop-select-iphone.webp) |

| 🖱 Hover on a card | 📟 Tablet (768 px) | 📱 Mobile (390 px) |
|---|---|---|
| ![Card hover effect](screenshots/desktop-hover.webp) | ![Tablet view](screenshots/tablet.webp) | ![Mobile view](screenshots/mobile.webp) |

## 🕹 How to Use

1. 👀 Open the page and compare the three phones by price and specs.
2. ⭐ The Samsung S24 card is highlighted as the default pick.
3. 🖱 Click **Select** on any card to move the highlight to it; its button then reads **Selected ✓**.

## 🚀 Getting Started

```bash
git clone https://github.com/Iqbolshoh/javascript-product-comparator.git
cd javascript-product-comparator
```

Then open `index.html` in your browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

> 🌐 Product images and the Inter font load from the internet, so keep a connection open.

## 🗂 Structure

```
javascript-product-comparator/
├── index.html      # Page markup and the three product cards
├── style.css       # Glassmorphism theme, grid, hover effects, responsive rules
├── script.js       # Select buttons that move the highlight
├── screenshots/    # README screenshots (WebP)
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 **HTML5** for the semantic markup
- 🎨 **CSS3** with Grid, gradients, `backdrop-filter` and transitions
- ⚡ **Vanilla JavaScript** for DOM events and `aria-pressed` button state
- 🔤 **Inter** font from Google Fonts

## 🤝 Contributing

Contributions are welcome! 🎯 Ideas: a search and filter bar, a table view that lines up specs row by row, price sorting, or products loaded from JSON.

1. 🍴 Fork the repository.
2. 🌿 Create a branch: `git checkout -b feature/my-idea`.
3. 💾 Commit your changes: `git commit -m "feat: add my idea"`.
4. 🚀 Push the branch and open a pull request.

## 📄 License

This project is released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
