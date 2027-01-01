# 🛒 Smart Product Comparator — JavaScript Product Comparator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)

A sleek, dark, glassmorphism **product comparison page** built with plain HTML, CSS and vanilla JavaScript. Three flagship phones sit side by side with their price in so'm and key specs, and one click on **Select** marks your pick as the highlighted card.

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

- 🃏 **Comparison cards** for iPhone 15, Samsung S24 and Pixel 8, each with a product image, price in so'm and specs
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

💬 I love meeting new people and talking about tech, business and creative ideas. Let's connect!

<div align="center">
  <table>
    <tr>
      <td>
        <a href="https://iqbolshoh.uz" target="_blank">
          <img src="https://img.icons8.com/color/48/domain.png"
               height="40" width="40" alt="Website" title="Website" />
        </a>
      </td>
      <td>
        <a href="mailto:iilhomjonov777@gmail.com" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/gmail.svg"
               height="40" width="40" alt="Email" title="Email" />
        </a>
      </td>
      <td>
        <a href="https://github.com/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/github.svg"
               height="40" width="40" alt="GitHub" title="GitHub" />
        </a>
      </td>
      <td>
        <a href="https://linkedin.com/in/iqbolshoh" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/linkedin.svg"
               height="40" width="40" alt="LinkedIn" title="LinkedIn" />
        </a>
      </td>
      <td>
        <a href="https://t.me/+998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/telegram.svg"
               height="40" width="40" alt="Telegram" title="Telegram" />
        </a>
      </td>
      <td>
        <a href="https://wa.me/998997799333" target="_blank">
          <img src="https://raw.githubusercontent.com/gayanvoice/github-active-users-monitor/master/public/images/icons/whatsapp.svg"
               height="40" width="40" alt="WhatsApp" title="WhatsApp" />
        </a>
      </td>
      <td>
        <a href="https://instagram.com/iqbolshoh.dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/instagram.svg"
               height="40" width="40" alt="Instagram" title="Instagram" />
        </a>
      </td>
      <td>
        <a href="https://x.com/iqbolshoh_dev" target="_blank">
          <img src="https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white"
               height="40" width="40" alt="X" title="X (Twitter)" />
        </a>
      </td>
      <td>
        <a href="https://www.youtube.com/@iqbolshoh_dev" target="_blank">
          <img src="https://raw.githubusercontent.com/rahuldkjain/github-profile-readme-generator/master/src/images/icons/Social/youtube.svg"
               height="40" width="40" alt="YouTube" title="YouTube" />
        </a>
      </td>
    </tr>
  </table>
</div>
