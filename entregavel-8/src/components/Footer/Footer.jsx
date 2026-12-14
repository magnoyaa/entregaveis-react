function Footer() {
  return (
    <footer className="bg-violet-600 dark:bg-violet-950 text-white border-t-4 border-black">
      <div className="max-w-3xl mx-auto px-4 py-4 flex flex-col gap-1 sm:flex-row sm:justify-between">
        <p>Contato: (98) 98804-0707</p>
        <a
          href="https://www.linkedin.com/in/antonio-m-49013b3b0/"
          target="_blank"
          rel="noreferrer"
          className="underline text-yellow-300"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  )
}

export default Footer
