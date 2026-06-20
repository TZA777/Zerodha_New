    import logo from "../assets/images/logo.svg";

    export default function NavBar() {
    return (
        <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div
            className="container p-1"
            style={{
                fontSize: "0.9rem",
                fontFamily: "sans-serif",
            }}
            >
            <a className="navbar-brand " href="/">
                <img src={logo} alt="logo" width="120px" />
            </a>

            <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span class="navbar-toggler-icon"></span>
            </button>

            <div
                className="collapse navbar-collapse "
                id="navbarSupportedContent"
            >
                <ul className="navbar-nav ms-auto mb-2 mb-lg-0 ">
                <li className="nav-item me-3">
                    <a className="nav-link text-muted link-primary" aria-current="page" href="/signup">
                    SignUp
                    </a>
                </li>
                <li className="nav-item me-3">
                    <a className="nav-link text-muted link-primary" href="/about">
                    About
                    </a>
                </li>
                <li className="nav-item me-3">
                    <a className="nav-link text-muted link-primary" href="/product">
                    Product
                    </a>
                </li>
                <li className="nav-item me-3">
                    <a className="nav-link text-muted link-primary" href="/pricing">
                    Pricing
                    </a>
                </li>
                <li className="nav-item me-3">
                    <a className="nav-link text-muted link-primary" href="/support">
                    Support
                    </a>
                </li>
                <li className="nav-item me-3">
                    <a className="nav-link " href="/menu">
                    <i className="fa-solid fa-bars"></i>
                    </a>
                </li>
                </ul>
            </div>
            </div>
        </nav>
        </>
    );
    }
