// src/app/guards/PublicRoute.tsx

import React from 'react';
import { Redirect, Route, RouteProps } from 'react-router-dom';

type PublicRouteProps = RouteProps;

export const PublicRoute: React.FC<PublicRouteProps> = ({
                                                            component: Component,
                                                            render,
                                                            ...rest
                                                        }) => {
    // const isAuthenticated = useSessionStore((state) => state.isAuthenticated);
     const isAuthenticated = true;

    return (
        <Route
            {...rest}
            render={
            (props) => {
                if (!isAuthenticated) {
                    return <Redirect to="/sign_up1" />;
                }

                if (Component) {
                    return <Component {...props} />;
                }

                if (render) {
                    return render(props);
                }

                return null;
            }}
        />
    );
};