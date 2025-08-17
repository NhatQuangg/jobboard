import Header from "@/components/Header";
import SideBar from "@/components/SideBar";

export default function Home() {
    const sidebarItems = [
        { icon: "🧭", label: "Explore", active: false },
        { icon: "📚", label: "Feed", active: false },
        { icon: "📝", label: "Inbox", active: false },
        { icon: "🛤️", label: "Job", active: false },
        { icon: "✅", label: "Event", active: false },
        { icon: "🎓", label: "Employers", active: false },
        { icon: "🎮", label: "Career Center", active: false },
    ];

    const jobListings = [
        {
            id: 1,
            company: "Ziff Davis",
            position: "Head of Product Design",
            isNew: true,
            logo: "🏢",
            location: "Remote",
            type: "Full-time",
            match: null,
        },
        {
            id: 2,
            company: "Microsoft",
            position: "UX/UI Designer",
            isNew: false,
            logo: "📱",
            location: "Remote",
            region: "India Only",
            type: "Contract",
            match: null,
        },
        {
            id: 3,
            company: "Airbnb",
            position: "Product Designer",
            isNew: false,
            logo: "🎨",
            location: "Remote",
            region: "UK Only",
            type: "Full-time",
            match: "94% MATCH",
        },
        {
            id: 4,
            company: "Spotify",
            position: "Sr UX Designer",
            isNew: false,
            logo: "🎵",
            location: "United States Only",
            type: "Full-time",
            match: null,
        },
    ];

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <SideBar sidebarItems={sidebarItems} />

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 overflow-hidden">
                {/* Header */}
                <Header />

                {/* Scrollable Main Content */}
                <main className="flex-1 overflow-y-auto bg-white px-24 py-6">
                    <div className="mx-auto">
                        {/* Job Listings Section */}
                        <div className="flex gap-8">
                            {/* Job Board */}
                            <div className="flex-1">
                                {/* Job board header */}
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        Job Board
                                    </h2>
                                    <div>
                                        <button className="bg-purple-100 text-purple-700 border-2 border-purple-700 px-4 py-2 mr-2 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors">
                                            All jobs
                                        </button>
                                        <button className="bg-purple-100 text-purple-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors">
                                            Saved
                                        </button>
                                    </div>
                                </div>

                                <hr className="border-gray-200 mb-6" />

                                {/* Job Cards */}
                                <div className="space-y-4">
                                    {jobListings.map((job) => (
                                        <a
                                            key={job.id}
                                            href={`/jobs/${job.id}`}
                                            className="bg-white border border-gray-200 rounded-[20px] p-6 hover:shadow-md transition-shadow block cursor-pointer"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-start gap-4">
                                                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                                                        {job.logo}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <span className="text-sm text-gray-500 uppercase tracking-wider">
                                                                {job.company}
                                                            </span>
                                                            {job.isNew && (
                                                                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                                                                    NEW
                                                                </span>
                                                            )}
                                                        </div>
                                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                                            {job.position}
                                                        </h3>
                                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                                            <div className="flex items-center gap-1">
                                                                <span>
                                                                    {
                                                                        job.location
                                                                    }
                                                                </span>
                                                                {job.region && (
                                                                    <span>
                                                                        •{" "}
                                                                        {
                                                                            job.region
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <span>
                                                                    {job.type}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {job.match && (
                                                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                                        {job.match}
                                                    </div>
                                                )}
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Filter Sidebar */}
                            <div className="w-80">
                                <div className="bg-white border border-gray-200 rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                        Filter
                                    </h3>

                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Keyword
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Company, job title..."
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div className="mb-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Location
                                        </label>
                                        <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                            <option>Country</option>
                                            <option>United States</option>
                                            <option>United Kingdom</option>
                                            <option>India</option>
                                            <option>Remote</option>
                                        </select>
                                    </div>

                                    <div className="space-y-3">
                                        <h4 className="font-medium text-gray-900">
                                            Job Type
                                        </h4>
                                        <div className="space-y-2">
                                            {[
                                                "Full-time",
                                                "Part-time",
                                                "Contract",
                                                "Freelance",
                                            ].map((type) => (
                                                <label
                                                    key={type}
                                                    className="flex items-center"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                    />
                                                    <span className="ml-2 text-sm text-gray-700">
                                                        {type}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
