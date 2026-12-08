export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${vollkorn.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}