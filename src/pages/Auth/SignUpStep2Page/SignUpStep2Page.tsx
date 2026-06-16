import React, { useRef, useState } from 'react';
import {
    IonButton,
    IonContent,
    IonImg,
    IonInput,
    IonItem,
    IonLabel,
    IonPage,
    IonRadio,
    IonTextarea,
} from '@ionic/react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';

import cls from './SignUpStep2Page.module.scss';
import defaultAvatar from '@/shared/assets/images/avatars/default.png';
import {selectSignUpStep1} from "../../../features/Auth/model/selectors/registerSelectors";
import {useAppDispatch, useAppSelector} from "../../../app/store/hooks";
import {clearRegisterDraft} from "../../../features/Auth/model/registerSlice";
import {register} from "../../../features/Auth/model/authThunks";
import {signUpStep2Schema, SignUpStep2Values} from "../../../features/Auth/model/registerSchemas";

const DEFAULT_AVATAR:string = defaultAvatar;

export const SignUpStep2Page: React.FC = () => {
    const { t } = useTranslation();
    const history = useHistory();
    const dispatch = useAppDispatch();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const step1 = useAppSelector(selectSignUpStep1);
    const [avatarPreview, setAvatarPreview] = useState(DEFAULT_AVATAR);

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors, touchedFields },
    } = useForm<SignUpStep2Values>({
        resolver: zodResolver(signUpStep2Schema),
        mode: 'onTouched',
        defaultValues: {
            aboutMyself: '',
            role: 'both',
            phone: '',
            street: '',
            apartment: '',
            region: '',
            city: '',
            post: '',
            photo: null,
        },
    });

    const choosePhoto = (): void => {
        fileInputRef.current?.click();
    };

    const onPhotoChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const file = event.target.files?.[0];

        if (!file) return;

        setValue('photo', file);
        setAvatarPreview(URL.createObjectURL(file));
    };

    const onSubmit: SubmitHandler<SignUpStep2Values> = async (values) => {
        if (!step1) return;

        const result = await dispatch(
            register({
                name: step1.name,
                lastName: step1.lastName,
                email: step1.email,
                password: step1.password,

                aboutMyself: values.aboutMyself ?? '',
                role: values.role,
                phone: values.phone,
                street: values.street ?? '',
                apartment: values.apartment ?? '',
                region: values.region ?? '',
                city: values.city ?? '',
                post: values.post ?? '',
                photo: values.photo ?? null,
            }),
        );

        if (register.fulfilled.match(result)) {
            dispatch(clearRegisterDraft());
            history.replace("/home");
        }
    };

    return (
        <IonPage>
            <IonContent fullscreen forceOverscroll={false}>
                <div className={`container_form`}>
                    <h2 className={`title_h2`}>
                        {t('AUTH_PAGE.REGISTRATION')}
                    </h2>

                    <h4 className={`title_h4`}>
                        {t('AUTH_PAGE.SIGNUP_STEP1.STEP2')}
                    </h4>

                    <form  className={"form_sign_up"}
                           onSubmit={handleSubmit(onSubmit)}
                           noValidate>
                        <div className={`${cls.wrapper_download} flexible centered column`}>
                            <IonImg
                                className={`${cls.avatar}`}
                                src={avatarPreview}
                                alt="" />

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                hidden
                                onChange={onPhotoChange}
                            />

                            <IonButton
                                type="button"
                                fill="outline"
                                className="button button_white_background"
                                onClick={choosePhoto}
                            >
                                {t('AUTH_PAGE.SIGNUP_STEP2.DOWNLOAD_PHOTO')}
                            </IonButton>
                        </div>

                        <h5 className={`title_h5 ${cls.title_about_myself}`}>
                            {t('AUTH_PAGE.SIGNUP_STEP2.ABOUT_MYSELF')}
                        </h5>

                        <Controller
                            name="aboutMyself"
                            control={control}
                            render={({ field }) => (
                                <IonTextarea
                                    className={`${cls.textarea_sign_up2}`}
                                    maxlength={100}
                                    counter
                                    fill="solid"
                                    value={field.value}
                                    placeholder={t('AUTH_PAGE.SIGNUP_STEP2.SEVERAL_WORDS_ABOUT_MYSELF')}
                                    onIonInput={(event) => field.onChange(event.detail.value ?? '')}
                                    onIonBlur={field.onBlur}
                                />
                            )}
                        />

                        <h5 className={`${cls.title_address} title_h5`}>
                            {t('AUTH_PAGE.SIGNUP_STEP2.ADDRESS')}
                        </h5>

                        <div className={`${cls.addresses_container}`}>
                            <Step2Input
                                name="phone"
                                control={control}
                                className={`${cls.phone_wrapper}`}
                                type="tel"
                                label={t('AUTH_PAGE.SIGNUP_STEP2.PHONE')}
                                placeholder={t('AUTH_PAGE.SIGNUP_STEP2.PHONE_PLACEHOLDER')}
                                error={errors.phone?.message}
                                touched={touchedFields.phone}
                                t={t}
                            />

                            <Step2Input
                                name="street"
                                control={control}
                                className={`${cls.street_wrapper}`}
                                label={t('AUTH_PAGE.SIGNUP_STEP2.STREET')}
                                placeholder={t('AUTH_PAGE.SIGNUP_STEP2.STREET_PLACEHOLDER')}
                                error={errors.street?.message}
                                touched={touchedFields.street}
                                t={t}
                            />

                            <Step2Input
                                name="apartment"
                                control={control}
                                className={`${cls.apartment_wrapper}`}
                                label={t('AUTH_PAGE.SIGNUP_STEP2.APARTMENT')}
                                placeholder={t('AUTH_PAGE.SIGNUP_STEP2.APARTMENT_PLACEHOLDER')}
                                error={errors.apartment?.message}
                                touched={touchedFields.apartment}
                                t={t}
                            />

                            <Step2Input
                                name="region"
                                control={control}
                                className={`${cls.region_wrapper}`}
                                label={t('AUTH_PAGE.SIGNUP_STEP2.REGION')}
                                placeholder={t('AUTH_PAGE.SIGNUP_STEP2.REGION_PLACEHOLDER')}
                                error={errors.region?.message}
                                touched={touchedFields.region}
                                t={t}
                            />

                            <Step2Input
                                name="city"
                                control={control}
                                className={`${cls.city_wrapper}`}
                                label={t('AUTH_PAGE.SIGNUP_STEP2.CITY')}
                                placeholder={t('AUTH_PAGE.SIGNUP_STEP2.CITY_PLACEHOLDER')}
                                error={errors.city?.message}
                                touched={touchedFields.city}
                                t={t}
                            />

                            <Step2Input
                                name="post"
                                control={control}
                                className={`${cls.post_wrapper}`}
                                label={t('AUTH_PAGE.SIGNUP_STEP2.POST_CODE')}
                                placeholder={t('AUTH_PAGE.SIGNUP_STEP2.POST_CODE_PLACEHOLDER')}
                                error={errors.post?.message}
                                touched={touchedFields.post}
                                t={t}
                            />
                        </div>

                        <div className={`${cls.wrapper_button} flexible centered`}>
                            <IonButton type="submit" className="button button_blue_background">
                                {t('AUTH_PAGE.REGISTER')}
                            </IonButton>
                        </div>
                    </form>
                </div>
            </IonContent>
        </IonPage>
    );
};

interface RoleRadioProps {
    value: string;
    label: string;
}

const RoleRadio: React.FC<RoleRadioProps> = ({ value, label }) => (
    <div className={`${cls.radio_wrapper} flexible align-center`}>
        <IonRadio className={`${cls.radio}`} value={value} />
        <IonLabel className={`${cls.radio_label}`}>{label}</IonLabel>
    </div>
);

interface Step2InputProps {
    name: keyof SignUpStep2Values;
    control: any;
    label: string;
    placeholder: string;
    type?: 'text' | 'tel';
    error?: string;
    touched?: boolean;
    t: (key: string) => string;
    className?: string
}

const Step2Input: React.FC<Step2InputProps> = ({
                                                   name,
                                                   control,
                                                   label,
                                                   placeholder,
                                                   type = 'text',
                                                   error,
                                                   touched,
                                                   t,
                                                    className
                                               }) => (
    <IonItem lines="none" className={`${className}`}>
        <IonLabel className={`label`}>{label}</IonLabel>

        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <IonInput
                    className={`input`}
                    type={type}
                    value={field.value as string}
                    placeholder={placeholder}
                    onIonInput={(event) => field.onChange(event.detail.value ?? '')}
                    onIonBlur={field.onBlur}
                />
            )}
        />

        <div className="sign-up-form__error-wrapper">
            {error && touched && (
                <span className="sign-up-form__error">
          {t(error)}
        </span>
            )}
        </div>
    </IonItem>
);