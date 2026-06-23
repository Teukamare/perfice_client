import React, {useState, useEffect} from 'react';
import {useParams, Link} from 'react-router-dom';
import meMiddleWare from '../middleware/meMiddleWare';
import UserPageOverview from '../components/elements/UserPageOverview';
import NotFoundPage from './NotFoundPage';
import '../css/UserPage.css';
import { Helmet, HelmetProvider } from 'react-helmet-async';

export default function UserPage() {
    const { username } = useParams(); 
    
    const [page, setPage] = useState(null);
    const [links, setLinks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPublicPageData = async () => {
            setIsLoading(true);
            setError('');

            const pageResponse = await meMiddleWare.getPageByUsername(username);

            if (pageResponse.errorMessage || !pageResponse.data) {
                setError('Page not found or temporarily forbbiden');
                setIsLoading(false);
                return;
            }

            const pageInfo = pageResponse.data?.info;

            if (!pageInfo) {
                setError('Page not found');
                setIsLoading(false);
                return;
            }

            const finalPage = pageInfo.page 
                ? { ...pageInfo.page, media: pageInfo.media } 
                : pageInfo;

            setPage(finalPage);

            const pageId = finalPage.id || finalPage._id;
            
            if (pageId) {
                const linksResponse = await meMiddleWare.getPageLinks(pageId);
                
                if (!linksResponse.errorMessage) {
                    const formattedLinks = (linksResponse.info || []).map(link => ({
                        ...link,
                        url: link.content || link.url || '',
                        isActive: link.active !== undefined ? link.active : true 
                    }));
                    setLinks(formattedLinks);
                }
            }

            setIsLoading(false);
        };

        if (username) {
            fetchPublicPageData();
        }
    }, [username]);

    if (isLoading) {
        return (
            <div className="public-page-center">
                <div className="loader">Waiting...</div>
            </div>
        );
    }

    if (error || !page) {
        return <NotFoundPage />;
    }

    return (
        <div className="public-page-container">
            <Helmet>
                <title>{"Explore " + page.title + " | Perfice"}</title>
            </Helmet>
            <div className="public-page-wrapper">
                <UserPageOverview page={page} links={links} />
            </div>
            
            <a href="/me/reg" className="perfice-branding">
                Powered by <strong>Perfice</strong>
            </a>
        </div>
    );
}