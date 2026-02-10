# 💘 Valentine Proposal App

A romantic, interactive web application to ask your special someone to be your Valentine. Built with modern web technologies for a smooth and delightful experience.

![Valentine Proposal Demo](https://media.tenor.com/ZhNxfL0GmoMAAAAi/mocha-bear-hearts.gif)

## ✨ Features

- **Interactive "No" Button**: The button playfully runs away when clicked, making it impossible to say no!
- **Glassmorphism Design**: A modern, frosted-glass aesthetic with a soft, romantic color palette.
- **Floating Hearts**: A dreamy background animation of floating hearts.
- **Email Notifications**: Get notified immediately via email when they say "Yes!" (powered by [Resend](https://resend.com)).
- **Confetti Celebration**: A joyous explosion of confetti upon acceptance.
- **Responsive**: Works perfectly on both desktop and mobile devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Effects**: [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)
- **Fonts**: [Google Fonts](https://fonts.google.com/) (Great Vibes, Emilys Candy, Courgette, Nunito)
- **Email**: [Resend](https://resend.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ installed
- A [Resend](https://resend.com) API Key (optional, for email notifications)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/zerfyt/valentine-proposal.git
    cd valentine-proposal
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    # or
    bun install
    ```

3.  **Set up environment variables**:
    Create a `.env.local` file in the root directory and add the following:
    ```env
    RESEND_API_KEY=re_123456789
    RECEIVER_EMAIL=your-email@example.com
    ```
    *Note: If you skip this, the email notifications will be mocked in the console.*

4.  **Run the development server**:
    ```bash
    npm run dev
    # or
    bun run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📝 Configuration

You can customize the messages in `app/page.js`:
- `getNoButtonText()`: Change the playful text on the "No" button.
- `handleYesClick`: Adjust confetti settings or email subject.

## 🤝 Inspiration

- Inspired by the original concept from **[Mewtru](https://mewtru.com/valentine)**
- Assests from [Tenor](https://tenor.com/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---
*Made with ❤️ for Valentine's Day 2026*
