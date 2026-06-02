import { useCallback, useState } from 'react'
import { CustomRouterContext } from './CustomRouterContext'
import { useLocation } from 'react-router';

const CustomRouterProvider = ({ children }) => {
    const { pathname } = useLocation();
    const [customPathname, setCustomPathname] = useState(pathname);

    const setRoute = useCallback((newPathname) => {
        setCustomPathname(newPathname);
    }, [])

    return (
        <CustomRouterContext value={{ customPathname, setRoute }}>
            {children}
        </CustomRouterContext>
    )
}

export default CustomRouterProvider;