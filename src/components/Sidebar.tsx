const Sidebar = () => {
    const socials = [
        {
            name: "LinkedIn",
            icon: "in",
            url: "https://www.linkedin.com/in/trishadelantar0720",
        },
        {
            name: "Gmail",
            icon: "@",
            url: "mailto:trishadelantar6@gmail.com",
        },
        {
            name: "Instagram",
            icon: "IG",
            url: "https://www.instagram.com/abcdefjinro",
        },
        {
            name: "Facebook",
            icon: "fb",
            url: "https://www.facebook.com/trisha.delantar.25348",
        },
        {
            name: "GitHub",
            icon: "GH",
            url: "https://github.com/trishadelantar000",
        },
    ];

    return (
        <aside
            className="
                fixed
                bottom-0
                left-0
                z-40
                flex
                h-16
                w-full
                items-center
                justify-center
                bg-[#0d0d0d]/95


                    md:top-0
                    md:bottom-auto
                    md:h-screen
                    md:w-20
                    md:flex-col
                    md:border-r
                    md:border-white/10
                "
        >
            <div
                className="
                    flex
                    items-center
                    gap-8

                    md:flex-col
                    md:gap-7
                "
            >
                {socials.map((social) => (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="
                            text-xs
                            font-semibold
                            tracking-wider
                            text-gray-500
                            transition
                            duration-200
                            hover:text-green-500
                        "
                    >
                        {social.icon}
                    </a>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;