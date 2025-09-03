export default function Footer({ className = "", ...props }) {
    return (
        <footer className={`footer ${className}`} {...props}>
            <div className="container">
                <div className="footer-content">
                    <p>
                        &copy; {new Date().getFullYear()} My Company. All rights
                        reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
