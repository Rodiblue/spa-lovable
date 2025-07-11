import React from 'react';
import styles from './changeUserIconPopup.module.scss';
import RemoveIcon from './../../../../../../../../../../assets/sideMenu/remove-16.svg';
import { MynrButton } from '../../../../../../../../../templates/mynrButton/mynrButton';
import { useLocalStorage } from '../../../../../../../../../../hooks/useLocalStorage';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../../../../redux/reducers';
import UserIcon from './../../../../../../../../../../assets/sideMenu/User-20.svg';
import ImageMask from './../../../../../../../../../../assets/sideMenu/image-mask.svg';
import { ReactSVG } from 'react-svg';

interface IChangeUserIconPopupProps {
    isChangeUserIconPopupVisible: boolean;
    setIsChangeUserIconPopupVisible: (isChangeUserIconPopupVisible: boolean) => void;
    setUserSettings:  Function;
}

enum ImageFitType {
    FILL = 'img-fill',
    CONTAIN = 'img-contain'
}

export const ChangeUserIconPopup: React.FC<IChangeUserIconPopupProps> = (props) => {
    const [userSettings, setUserSettings] = useLocalStorage("users-settings", '[]');
    // REDUX
    const authentication: any = useSelector((state: RootState) => state.authentication);
    // STATE
    const [imageMaskSize, setImageMaskSize] = React.useState<number>(100);
    const [imageProps] = React.useState<{size: number, left: number, top: number, url: string, scale: number}>({size: 100, left: 0, top: 0, url: '', scale: 1});
    const [imageSrc, setImageSrc] = React.useState<string>('');
    const maskRef: any = React.useRef(null);
    const [imageFitType, setImageFitType] = React.useState<ImageFitType>(ImageFitType.CONTAIN);


    const onSaveButtonClick = (e: any) => {
        e.stopPropagation();
        let new_scale: number = 300 / imageMaskSize;
        let old_users_settings: any = JSON.parse(userSettings);
        let user_data: any = null;
        old_users_settings.forEach((user: any) => {
            if (user.id === authentication.user.id) {
                user_data = user;
            }
        });
        const new_user_settings: any = [];
        if (user_data !== null) {
            old_users_settings.forEach((user: any) => {
                if (user.id === authentication.user.id) {
                    user.left = -35 / imageMaskSize * imageProps.left;
                    user.top = -35 / imageMaskSize * imageProps.top;
                    user.url = imageProps.url;
                    user.object_fit_type = imageFitType === 'img-fill' ? 'fill' : 'contain';
                    user.size = `${new_scale * 35}px`;
                    props.setUserSettings({
                        id: user.id,
                        left: -35 / imageMaskSize * imageProps.left,
                        top: -35 / imageMaskSize * imageProps.top,
                        url: imageProps.url,
                        object_fit_type: imageFitType === 'img-fill' ? 'fill' : 'contain',
                        size: `${new_scale * 35}px`
                    });
                }
                new_user_settings.push(user);
            });
        }
        else {
            old_users_settings.forEach((user: any) => {
                new_user_settings.push(user);
            });
            new_user_settings.push({id: authentication.user.id,
                left: `${-35 / imageMaskSize * imageProps.left}px`,
                top: `${-35 / imageMaskSize * imageProps.top}px`,
                url: imageProps.url,
                object_fit_type: imageFitType === 'img-fill' ? 'fill' : 'contain',
                size: `${new_scale * 35}px`
            });
            props.setUserSettings({
                id: authentication.user.id,
                left: -35 / imageMaskSize * imageProps.left,
                top: -35 / imageMaskSize * imageProps.top,
                url: imageProps.url,
                object_fit_type: imageFitType === 'img-fill' ? 'fill' : 'contain',
                size: `${new_scale * 35}px`
            });
        }
        setUserSettings(JSON.stringify(new_user_settings))
    }

    const initResizerFn = () => {
        let x: any, y: any;
        function rs_mousedownHandler ( e: any ) {
            if (e.which === 1) {
                x = e.clientX;
                y = e.clientY;
                document.addEventListener("mousemove", rs_mousemoveHandler);
                document.addEventListener("mouseup", rs_mouseupHandler);
            }
        };
        function rs_mousemoveHandler ( e: any ) {
            let leftValue = Number(maskRef.current.style.left.split("px")[0]);
            let topValue = Number(maskRef.current.style.top.split("px")[0]);
            let newX = leftValue + e.clientX - x;
            let newY = topValue + e.clientY - y;
            x = e.clientX;
            y = e.clientY;
            if (newX <= 300 - maskRef.current.clientWidth && newX >= 0) {
                imageProps.left = newX;
                maskRef.current.style.left = `${newX}px`;
            }
            if (newY <= 300 - maskRef.current.clientHeight && newY >= 0) {
                imageProps.top = newY;
                maskRef.current.style.top = `${newY}px`;
            }
        };
        function rs_mouseupHandler () {
            document.removeEventListener("mousemove", rs_mousemoveHandler);
            document.removeEventListener("mouseup", rs_mouseupHandler);
        }
        maskRef.current.addEventListener("mousedown", rs_mousedownHandler);
    };

    React.useEffect(() => {
        initResizerFn();
    }, []);

    return (
        <div className={styles['change-user-icon-popup']}
            style={props.isChangeUserIconPopupVisible ? {} : {visibility: 'hidden'}}
            onClick={(e: any) => {props.setIsChangeUserIconPopupVisible(false)}}
        >
            <div className={styles['content-container']}
                onClick={(e: any) => {e.stopPropagation()}}
            >
                <div className={styles['content']}>
                    <div className={styles['header']}>
                        <div className={styles['title']}>Edit profile</div>
                        <button className={styles['close-button']}
                            onClick={(e: any) => {props.setIsChangeUserIconPopupVisible(false)}}
                        >
                            <ReactSVG src={RemoveIcon}/>
                        </button>
                    </div>
                    <div className={styles['image-section']}>
                        <div className={styles['text']}>Avatar</div>
                        <div className={styles['image-container']}>
                            <div className={styles['user-image']}>
                                <ReactSVG src={UserIcon}/>
                            </div>
                            {imageSrc !== '' ?
                                <img src={imageProps.url} className={styles[imageFitType]} height='300px' width='300px' alt = 'No Image'/> :
                                null
                            }
                            <div className={styles['image-mask']}
                                id='image-mask-3254'
                                ref={maskRef}
                                style={{width: `${imageMaskSize}px`, height: `${imageMaskSize}px`}}
                            >
                                {/* <ImageMask
                                    width={`${imageMaskSize}px`}
                                    height={`${imageMaskSize}px`}
                                /> */}
                            </div>
                        </div>
                    </div>
                    <div className={styles['buttons-section']}>
                        <MynrButton
                            onClick={onSaveButtonClick}
                            buttonStyle='tertiary'
                            buttonColor='primary-color'
                            buttonSize='medium'
                            text='Save changes'
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};