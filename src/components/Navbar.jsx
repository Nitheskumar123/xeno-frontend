import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { token, logout, tenantId } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
            {/* Left section */}
            <div className="flex items-center gap-6">
                <h1
                    className="text-xl font-bold cursor-pointer"
                    onClick={() => navigate("/")}
                >
                    XenoProject
                </h1>

                {/* Links always visible */}
                <Link
                    to="/dashboard"
                    className="hover:text-blue-400 transition-colors duration-200"
                >
                    Dashboard
                </Link>

                {token && (
                    <>
                        <Link
                            to="/add-customer"
                            className="hover:text-blue-400 transition-colors duration-200"
                        >
                            Add Customer
                        </Link>
                        <Link
                            to="/add-product"
                            className="hover:text-blue-400 transition-colors duration-200"
                        >
                            Add Product
                        </Link>
                        <Link
                            to="/add-order"
                            className="hover:text-blue-400 transition-colors duration-200"
                        >
                            Add Order
                        </Link>
                    </>
                )}
            </div>

            {/* Right section */}
            <div className="flex items-center gap-4">
                {token ? (
                    <>
                        <span className="text-sm text-gray-300">
                            Tenant ID: {tenantId}
                        </span>
                        <button
                            onClick={handleLogout}
                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md transition duration-200"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link
                            to="/login"
                            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition duration-200"
                        >
                            Login
                        </Link>
                        <Link
                            to="/signup"
                            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md transition duration-200"
                        >
                            Signup
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
