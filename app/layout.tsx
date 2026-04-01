import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
title: "Top 5 NBA Players",
description: "CPAN 144 Assignment 1 by Arman Dhillon",
};

export default function RootLayout({
children,
}: {
children: React.ReactNode;
}) {

return (
<html lang="en">
<body>

<Navbar />

<main className="page-container">
{children}
</main>

</body>
</html>
);
}