# 🔐 Premium React Password Generator

A sleek, product-grade password generator built with React and Tailwind CSS. This project moves away from generic, gradient-heavy designs in favor of a minimalist, high-end dark mode interface (inspired by Vercel and Apple). 

Built with user experience and actual security in mind, it utilizes the Web Crypto API for true randomness and provides real-time visual feedback without relying on intrusive browser alerts.

## ✨ Features

* **Cryptographically Secure:** Uses `window.crypto.getRandomValues()` instead of standard `Math.random()` to ensure true entropy and enterprise-level security.
* **Real-time Auto-Generation:** The password updates instantly as you adjust the length slider or toggle character requirements. 
* **Dynamic Strength Meter:** A reactive, color-coded strength indicator (Weak, Fair, Strong) analyzes the password based on length and character variety.
* **Frictionless UX:** Replaces annoying browser `alert()` popups with a smooth, inline "Copied!" button state that reverts automatically.
* **Custom UI Components:** Features custom-built, animated iOS-style toggle switches and a styled range slider for a premium feel.
* **Minimalist Dark Theme:** High-contrast, accessibility-friendly dark UI using deep blacks and charcoal grays with indigo accents.

## 🛠️ Tech Stack

* **Framework:** React.js (Hooks: `useState`, `useEffect`, `useCallback`)
* **Styling:** Tailwind CSS
* **Icons:** Inline SVGs
* **Security:** Web Crypto API

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js and npm (or yarn) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/yourusername/premium-password-generator.git](https://github.com/yourusername/premium-password-generator.git)
