// ordersTemplate.js
export const navTemplate = `
        <div class="nav position-fixed w-100 ">
            <nav class="navbar navbar-expand-lg" style="width: 100%">
                <div class="container px-5">
                    <a class="mylogo navbar-brand " href="#">Cake For You</a>
                    <button class="navbar-toggler  ms-auto" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false"
                        aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon ms-auto"></span>
                    </button>
                    <div class="collapse navbar-collapse justify-content-center" id="navbarNavDropdown">
                        <ul class="navbar-nav">
                            <li class="nav-item">
                                <a class="nav-link  active" id="home" aria-current="page" href="../index.html">Home</a>
                            </li>
                            <li class="nav-item dropdown">
                                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                                    aria-expanded="false">
                                    Category
                                </a>
                                <ul class="dropdown-menu">
                                    <li><a class="dropdown-item " href="#">Action</a></li>
                                    <li><a class="dropdown-item " href="#">Another action</a></li>
                                    <li><a class="dropdown-item " href="#">Something else here</a></li>
                                </ul>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link " id="about" href="../about/about.html">About</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link " href="#">Contact
                                    US</a>
                            </li>
                        </ul>
                    </div>
                    <div class="icon d-none d-lg-block">
                        <a href="#" class="text-decoration-none" data-bs-toggle="modal" data-bs-target="#favModal">
                            <i class="fa-solid fa-heart  m-2"></i>
                        </a>
                        <a href="#" class="text-decoration-none">
                            <i class="fa-solid fa-user"></i>
                        </a>
                        <a href="#" class="cakeIcon text-decoration-none">
                            <img src="img/cupcake1.png" alt="" width="35">
                        </a>
                    </div>
                    <div>
                        <button class="hover-button d-none d-lg-block">
                            <a href="#" class="fs-6 text-decoration-none ">LogIn</a>
                        </button>
                        <button class="hover-button d-none ">
                            <a href="#" class="fs-6 text-decoration-none">Sign Up</a>
                        </button>
                    </div>
                </div>
            </nav>
        </div>
`;

export function initNav() {
    let nav = document.querySelector(".nav");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = "#fff8f0";
            // nav.style.color = "rgb(195, 120, 7)"
        } else {
            nav.style.backgroundColor = "rgba(255, 255, 255, 0.6)"

        }
    });
}