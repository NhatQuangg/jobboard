export default function Header() {
    return (
        <header className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-solid border-black-200 flex items-center justify-end">
            <div className="flex items-center gap-1">
                <a
                    href=""
                    className="flex items-center h-[36px] px-[10px] rounded-[8px] text-[14px] leading-[24px] font-bold text-grey-400 hover:bg-gray-100 transition-colors"
                >
                    <span className="">Log in</span>
                </a>
                <a
                    href=""
                    className="h-[36px] px-[10px] rounded-[8px] text-[14px] leading-[24px] font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                    <span className="">Sign up</span>
                </a>
            </div>
        </header>
    );
}
