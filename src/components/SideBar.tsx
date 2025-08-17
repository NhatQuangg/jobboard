interface SidebarItem {
    icon: string;
    label: string;
    active: boolean;
}

interface SideBarProps {
    sidebarItems: SidebarItem[];
}

export default function SideBar({ sidebarItems }: SideBarProps) {
    return (
        <aside className="h-full sticky top-0 shrink-0 bg-sidebar-background border-r border-solid border-black-200 flex flex-col w-52">
            <div className="py-4 px-3 shrink-0">
                <h2 className="font-bold text-lg">Job Board</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
                <div className="mb-2">
                    <nav className="space-y-1">
                        {sidebarItems.slice(0, 2).map((item, index) => (
                            <a
                                key={index}
                                href="#"
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                                    item.active
                                        ? "bg-blue-50 text-blue-600 font-medium"
                                        : "text-gray-700 hover:bg-black-50"
                                }`}
                            >
                                <span className="text-base">{item.icon}</span>
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <hr className="border-t border-black-200 my-4" />

                <div>
                    <nav className="space-y-1">
                        {sidebarItems.slice(2).map((item, index) => (
                            <a
                                key={index}
                                href="#"
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-black-700 transition-colors ${
                                    item.active
                                        ? "bg-blue-50 text-blue-600 font-medium"
                                        : "text-gray-700 hover:bg-black-50"
                                }`}
                            >
                                <span className="text-base">{item.icon}</span>
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </aside>
    );
}