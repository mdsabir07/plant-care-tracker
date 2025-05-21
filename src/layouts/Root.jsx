import React, { useEffect } from 'react';
import Header from '../components/Header/Header';
import { Outlet, useMatches } from 'react-router';
import Footer from '../components/Footer/Footer';

const Root = () => {
    const matchs = useMatches();
    useEffect(() => {
        const matchWithTitle = [...matchs].reverse().find(match => match.handle?.title);
        if (matchWithTitle) {
            document.title = matchWithTitle.handle.title;
        }
    }, [matchs]);

    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>
    );
};

export default Root;