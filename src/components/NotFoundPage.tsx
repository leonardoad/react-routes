import type React from "react";
import { Link } from "react-router-dom";


export const NotFoundPage: React.FC = () => {

    return <>
        <h1>Not found</h1>
        <Link to={'/'}>Go Home</Link>
    </>
}