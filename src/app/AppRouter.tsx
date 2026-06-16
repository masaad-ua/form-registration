import React, {memo} from 'react';
import {IonRouterOutlet} from "@ionic/react";
import {Redirect, Route} from "react-router-dom";
import {PublicRoute} from "./guards/PuplicRoute";
import {SignUpStep1Page} from "../pages/Auth/SignUpStep1Page/SignUpStep1Page";
import {SignUpStep2Page} from "../pages/Auth/SignUpStep2Page/SignUpStep2Page";

const AppRouter:React.FC = () => {
   return(
       <IonRouterOutlet>
           <Route
               exact
               path=''
               render={() =>
                   <Redirect to='/sign_up1' />
           }
           />
        <PublicRoute
           exact
           path='/sign_up1'
           component={SignUpStep1Page}
        />

        <PublicRoute
           exact
           path='/sign_up2'
           component={SignUpStep2Page}
        />
       </IonRouterOutlet>
   )
};

export default memo(AppRouter);
