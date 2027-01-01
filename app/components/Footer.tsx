export default function Footer() {
    return (
        <footer className="border p-4 text-center">
            <div className="grid grid-cols-3 gap-4">
                <div>
                    <h3 className="font-bold text-xl">My Store</h3>
                    <p className="text-xs">Your favorite online store.</p>
                </div>
                <div>
                    <h3 className="font-bold text-xl">Quick Links</h3>
                        <ul className="text-xs space-y-2">
                            <li >Home</li>
                            <li >Products</li>
                            <li >Categories</li>
                        </ul>
                </div>
                <div>
                    <h3 className="font-bold text-xl">Support</h3>
                    <ul className="text-xs space-y-2">
                            <li >Contact Us</li>
                            <li >About Us</li>
                            <li >Privacy Policy</li>
                        </ul>
                
                </div>
            </div>
                <p className="border-t mt-4 pt-4 text-xs" >© 2026 My Store. All rights reserved.</p>
        </footer>

    );
}