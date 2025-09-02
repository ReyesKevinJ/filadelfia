import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function Guest({ children }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gray-100">
            <div>
                <Link href="/">
                    <ApplicationLogo className="w-auto h-20 fill-current text-gray-500" />
                </Link>
            </div>

            <div className="w-full sm:max-w-md mt-6 shadow-md overflow-hidden sm:rounded-lg">
                <div className="flex justify-center items-center py-2 bg-sky-400">
                    <h2 className="text-xl font-bold text-black">Conetcar</h2>
                </div>
                <div className='px-6 py-4 bg-white'>

                    {children}
                </div>
            </div>
        </div>
    );
}
