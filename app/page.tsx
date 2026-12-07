const projects = [
  {
    title: "Full-Stack E-commerce Website",
    desc: "Online store with user accounts, product browsing, cart, checkout with delivery options and cash on delivery, and order history. Includes an admin area for managing products, orders, and users. Prices are in birr ",
    tech: "React, vite, Tailwind CSS, Express, Node.js, MongoDB, JWT",
    link: "https://ecommerce-store-bile.vercel.app",
    github: "https://github.com/bile1995/Ecommerce-store",
  },
  {
  title: "Smart Waste Sorting & Collection System",
  desc: "Web platform for apartment communities. Residents log waste, admins manage bins and assign pickups, and collectors complete them. Bin fill levels are inferred from logged waste, with threshold notifications and exportable reports. Senior project.",
  tech: "PHP, MySQL, JavaScript, Bootstrap, HTML/CSS",
  link: "#",
  github: "https://github.com/bile1995/final-project",
},
  {
    title: "Viator Website Replica",
    desc: "Front-end replica of 5 pages of the Viator trip guide site.",
    tech: "HTML, CSS, JavaScript",
    link: "#",
    github: "#",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold">Hi, I'm Bile</h1>
      <p className="mt-3 text-lg text-gray-500">
        Full-stack web developer. I build websites and apps that work.
      </p>

      <h2 className="mt-14 text-2xl font-semibold">Projects</h2>
      <div className="mt-6 grid gap-5">
        {projects.map((p) => (
          <div key={p.title} className="rounded-xl border border-gray-500/30 p-5">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2">{p.desc}</p>
            <p className="mt-2 text-sm text-gray-500">{p.tech}</p>
            <div className="mt-3 flex gap-4 text-sm">
              <a href={p.link} className="underline">Live / Demo</a>
              <a href={p.github} className="underline">GitHub</a>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold">Contact</h2>
      <p className="mt-3">
        <a href="bilemohammedabde@gmail.com" className="underline">EMAIL</a>
      </p>
    </main>
  );
}