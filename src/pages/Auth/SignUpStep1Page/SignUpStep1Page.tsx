// src/pages/auth/SignUpStep1Page/SignUpStep1Page.tsx

import React from 'react';
import {
    IonButton,
    IonContent,
    IonInput,
    IonItem,
    IonLabel,
    IonPage,
} from '@ionic/react';
import {Controller, SubmitHandler, useForm} from 'react-hook-form';
import {useHistory} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {zodResolver} from '@hookform/resolvers/zod';

import cls from './SignUpStep1Page.module.scss';

import {
    signUpStep1Schema,
    SignUpStep1Values
} from "../../../features/Auth/model/registerSchemas";
import {useAppDispatch} from "../../../app/store/hooks";
import {saveSignUpStep1} from "../../../features/Auth/model/registerSlice";

export const SignUpStep1Page: React.FC = () => {
    const {t} = useTranslation();
    const history = useHistory();
    const dispatch = useAppDispatch();

    const {
        control,
        handleSubmit,
        formState: {errors, touchedFields},
    } = useForm<SignUpStep1Values>({
        resolver: zodResolver(signUpStep1Schema),
        mode: 'onTouched',
        defaultValues: {
            name: '',
            lastName: '',
            email: '',
            password: '',
            repeatPassword: '',
        },
    });

    const onSubmit: SubmitHandler<SignUpStep1Values> = (values) => {
        dispatch(saveSignUpStep1(values));
        history.push('/sign_up2');
    };

    return (
        <IonPage>
            <IonContent fullscreen forceOverscroll={false} className="sign-up-page">
                <div className={`container_form`}>
                    <h2 className={`title_h2`}>
                        {t('AUTH_PAGE.REGISTRATION')}
                    </h2>

                    <h4 className={`title_h4`}>
                        {t('AUTH_PAGE.SIGNUP_STEP1.STEP1')}
                    </h4>

                    <form className={`form_sign_up`}
                          onSubmit={handleSubmit(onSubmit)}
                          noValidate>
                        <FormInput
                            name="name"
                            control={control}
                            className={`${cls.item_first}`}
                            label={t('AUTH_PAGE.SIGNUP_STEP1.NAME')}
                            placeholder={t('AUTH_PAGE.SIGNUP_STEP1.NAME_PLACEHOLDER')}
                            error={errors.name?.message}
                            touched={touchedFields.name}
                            t={t}
                        />

                        <FormInput
                            name="lastName"
                            control={control}
                            className={`${cls.item_second}`}
                            label={t('AUTH_PAGE.SIGNUP_STEP1.LASTNAME')}
                            placeholder={t('AUTH_PAGE.SIGNUP_STEP1.LASTNAME_PLACEHOLDER')}
                            error={errors.lastName?.message}
                            touched={touchedFields.lastName}
                            t={t}
                        />

                        <FormInput
                            name="email"
                            control={control}
                            className={`${cls.item_third}`}
                            type="email"
                            label={t('AUTH_PAGE.EMAIL')}
                            placeholder={t('AUTH_PAGE.EMAIL_PLACEHOLDER')}
                            error={errors.email?.message}
                            touched={touchedFields.email}
                            t={t}
                        />
                        <FormInput
                            name="password"
                            control={control}
                            className={`${cls.item_fourth}`}
                            type="password"
                            label={t('AUTH_PAGE.PASSWORD')}
                            placeholder={t('AUTH_PAGE.PASSWORD_PLACEHOLDER')}
                            error={errors.password?.message}
                            touched={touchedFields.password}
                            t={t}
                        />

                        <FormInput
                            name="repeatPassword"
                            control={control}
                            className={`${cls.item_fifth}`}
                            type="password"
                            label={t('AUTH_PAGE.SIGNUP_STEP1.REPEAT_PASSWORD')}
                            placeholder={t('AUTH_PAGE.PASSWORD_PLACEHOLDER')}
                            error={errors.repeatPassword?.message}
                            touched={touchedFields.repeatPassword}
                            t={t}
                        />

                        <div className={`wrapper_button flexible centered`}>
                            <IonButton type="submit"
                                       className={`button button_green_background`}
                            >
                                {t('AUTH_PAGE.SIGNUP_STEP1.STEP2')}
                            </IonButton>
                        </div>

                        <div className={`${cls.wrapper_link} flexible centered`}>
                            <span className={`question`}>
                                {t('AUTH_PAGE.SIGNUP_STEP1.HAVE_ACCOUNT')}
                            </span>

                        </div>
                    </form>
                </div>
            </IonContent>
        </IonPage>
    );
};

interface FormInputProps {
    name: keyof SignUpStep1Values;
    control: any;
    label: string;
    placeholder: string;
    type?: 'text' | 'email' | 'password';
    error?: string;
    touched?: boolean;
    t: (key: string) => string;
    className: string
}

const FormInput: React.FC<FormInputProps> = ({
                                                 name,
                                                 control,
                                                 label,
                                                 placeholder,
                                                 type = 'text',
                                                 error,
                                                 touched,
                                                 className,
                                                 t,
                                             }) => (
    <IonItem lines="none" className={className}>
        <IonLabel className="label">{label}</IonLabel>

        <Controller
            name={name}
            control={control}
            render={({field}) => (
                <IonInput
                    className="input"
                    type={type}
                    value={field.value}
                    placeholder={placeholder}
                    onIonInput={(event) => field.onChange(event.detail.value ?? '')}
                    onIonBlur={field.onBlur}
                />
            )}
        />

        <div className="error_wrapper flexible">
            {error && touched && (
                <span className="error-message">
          {t(error)}
        </span>
            )}
        </div>
    </IonItem>
);