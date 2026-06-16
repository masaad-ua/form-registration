import React from 'react';
import {
    IonButton,
    IonCheckbox,
    IonInput,
    IonItem,
    IonLabel,
    IonSpinner,
} from '@ionic/react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';

import { ROUTES } from '@/app/routes';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { login } from '@/features/auth/model/authThunks';

import {
    LoginFormValues,
    loginSchema,
} from '../model/loginSchema';

import cls from './LoginForm.module.scss';
import {selectAuthError, selectAuthLoading} from "@/entities/Session/model/selectors/selectors";
import {AppRoutes} from "@/shared/const/router";

export const LoginForm: React.FC = () => {
    const { t } = useTranslation();
    const history = useHistory();
    const dispatch = useAppDispatch();

    const isLoading = useAppSelector(selectAuthLoading);
    const authError = useAppSelector(selectAuthError);
    const schema = loginSchema(t);

    const {
        control,
        handleSubmit,
        formState: { errors, touchedFields },
    } = useForm <LoginFormValues>({
        resolver: zodResolver(schema),
        mode: 'onTouched',
        defaultValues: {
            email: '',
            password: '',
            remember: false,
        },
    });

    const signIn: SubmitHandler<LoginFormValues> = async (values) => {
        console.log("signIn values", values);
        const result = await dispatch(login(values));

        if (login.fulfilled.match(result)) {
            history.replace(ROUTES[AppRoutes.TABS][AppRoutes.TABS_HOME]);
        }
    };

    const navigateToSignUp1 = (): void => {
        history.push(ROUTES[AppRoutes.AUTH][AppRoutes.AUTH_SIGN_UP][AppRoutes.AUTH_SIGN_UP1]);
    };

    return (
        <form
            className="form_sign_in"
            onSubmit={handleSubmit(signIn)}
            noValidate
        >
            <IonItem
                lines="none"
                className={`${cls.item_fist}` +
                    errors.emailSignIn && touchedFields.emailSignIn
                        ? 'invalid'
                        : ''
                }
            >
                <IonLabel className="label">
                    {t("AUTH_PAGE.EMAIL")}
                </IonLabel>

                <Controller
                    name="emailSignIn"
                    control={control}
                    render={({field}) => (
                        <IonInput
                            className={"input"}
                            type="email"
                            id="email"
                            placeholder={t(`AUTH_PAGE.EMAIL_PLACEHOLDER`)}
                            value={field.value}
                            onIonInput={(event) => {
                                field.onChange(event.detail.value ?? '');
                            }}
                            onIonBlur={field.onBlur}
                        />
                    )}
                />

                <div className="error_wrapper flexible">
                    {errors.emailSignIn && touchedFields.emailSignIn && (
                        <span className={`email_error_message error_message`}>
                                        {errors.emailSignIn.message}
                                    </span>
                    )}
                </div>
            </IonItem>

            <IonItem lines="none"
                     className={`${cls.item_second}`}

            >
                <IonLabel className="label">
                    {t("AUTH_PAGE.PASSWORD")}
                </IonLabel>

                <Controller
                    name="password"
                    control={control}
                    render={({field}) => (
                        <IonInput
                            className={
                                errors.password && touchedFields.password
                                    ? 'input invalid'
                                    : 'input'
                            }
                            type="password"
                            placeholder={t("AUTH_PAGE.PASSWORD_PLACEHOLDER")}
                            value={field.value}
                            onIonInput={(event) => {
                                field.onChange(event.detail.value ?? '');
                            }}
                            onIonBlur={field.onBlur}
                        />
                    )}
                />

                <div className="error_wrapper flexible">
                    {errors.password && touchedFields.password && (
                        <span className="error_message">
                                        {errors.password.message}
                                    </span>
                    )}
                </div>
            </IonItem>

            <div className={`${cls.wrapper_checkbox}`}>
                <Controller
                    name="rememberMe"
                    control={control}
                    render={({field}) => (
                        <IonCheckbox
                            labelPlacement="end"
                            checked={field.value}
                            onIonChange={(event) => {
                                field.onChange(event.detail.checked);
                            }}
                        >
                            {t("AUTH_PAGE.SIGNIN.REMEMBER_ME")}
                        </IonCheckbox>
                    )}
                />
            </div>

            {authError && (
                <div className="login_form_server_error">
                    {authError}
                </div>
            )}

            <div className={`${cls.wrapper_button} flexible centered`}>
                <IonButton
                    type="submit"
                    className={"button button_blue_background"}
                    disabled = {isLoading}
                >
                    {  isLoading ? <IonSpinner name="crescent"/> : t("AUTH_PAGE.ENTER")}
                </IonButton>
            </div>

            <div className={`${cls.wrapper_link} flexible centered`}>
                              <span className="question">
                                {t("AUTH_PAGE.SIGNIN.HAVE_NOT_ACCOUNT")}
                              </span>

                <button
                    type="button"
                    className="link"
                    onClick={navigateToSignUp1}
                >
                    {t("AUTH_PAGE.REGISTER")}
                </button>
            </div>
        </form>
    );
};