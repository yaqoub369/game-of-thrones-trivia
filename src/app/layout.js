import './globals.css';

export const metadata = {
  title: 'Game of Thrones Trivia',
  description: 'A trial of knowledge, worth & valor in the world of Westeros',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
