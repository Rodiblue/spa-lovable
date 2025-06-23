import React from 'react';
import styles from './changeImagePopup.module.scss';
import Popup from 'devextreme-react/popup';

interface IChangeImagePopupProps {
    change_image_popup: boolean;
    set_change_image_popup: Function;
    set_user_settings:  Function;
    user: any;
}

// enum ProportionType {
//     HORIZONTAL = 'horizontal-proportions',
//     VERTICAL = 'vertical-proportions',
//     SQUARE = 'square-proportions'
// }

/* enum ImageFitType {
    FILL = 'img-fill',
    CONTAIN = 'img-contain'
}*/

export const ChangeImagePopup: React.FC<IChangeImagePopupProps> = (props) => {
    // const [image_proportions, set_image_proportions] = React.useState<ProportionType>(ProportionType.SQUARE);
    const [image_mask_size, set_image_mask_size] = React.useState<number>(100);
    const [image_props] = React.useState<{size: number, left: number, top: number, url: string, scale: number}>({size: 100, left: 0, top: 0, url: '', scale: 1});
    // const [image_src, set_image_src] = React.useState<string>('');
    const mask_ref: any = React.useRef(null);
    // const [image_fit_type, set_image_fit_type] = React.useState<ImageFitType>(ImageFitType.CONTAIN)

    /* const [user_settings, set_user_settings] = useLocalStorage("users-settings", '[]');

    const authentication: any = useSelector((state: RootState) => state.authentication);*/

    const handleClose = () => {
        props.set_change_image_popup(false);
    };

    const onComponentClick = (e: any) => {
        e.stopPropagation();
    }

    const onChangeImageFitTypeFill = (e: any) => {
        e.stopPropagation();
        // set_image_fit_type(ImageFitType.FILL);
    };

    const onChangeImageFitTypeContain = (e: any) => {
        e.stopPropagation();
        // set_image_fit_type(ImageFitType.CONTAIN);
    };

    const onPlusButtonClick = (e: any) => {
        e.stopPropagation();
        image_props.size = image_mask_size + 10;
        set_image_mask_size(image_mask_size + 10);
    };

    const onMinusButtonClick = (e: any) => {
        e.stopPropagation();
        image_props.size = image_mask_size - 10;
        set_image_mask_size(image_mask_size - 10);
    };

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
            let leftValue = Number(mask_ref.current.style.left.split("px")[0]);
            let topValue = Number(mask_ref.current.style.top.split("px")[0]);
            let newX = leftValue + e.clientX - x;
            let newY = topValue + e.clientY - y;
            x = e.clientX;
            y = e.clientY;
            if (newX <= 300 - mask_ref.current.clientWidth && newX >= 0) {
                image_props.left = newX;
                mask_ref.current.style.left = `${newX}px`;
            }
            if (newY <= 300 - mask_ref.current.clientHeight && newY >= 0) {
                image_props.top = newY;
                mask_ref.current.style.top = `${newY}px`;
            }
        };
        function rs_mouseupHandler () {
            document.removeEventListener("mousemove", rs_mousemoveHandler);
            document.removeEventListener("mouseup", rs_mouseupHandler);
        }
        mask_ref.current.addEventListener("mousedown", rs_mousedownHandler);
    };

    const inputChangeImage = (e: any) => {
        // console.log(e.target.files);
        const data = new FileReader();
        data.addEventListener('load', ()=> {
            const newImageData = data.result;
            if (typeof newImageData === 'string') {
                image_props.url = newImageData;
                // set_image_src(newImageData);
            }
            else {
                console.log('FileReader ERROR!');
            }
        });
        data.readAsDataURL(e.target.files[0]);
    };

    const onSaveButtonClick = (e: any) => {
        e.stopPropagation();
        /* let new_scale: number = 300 / image_mask_size;
        console.log(new_scale);
        let old_users_settings: any = JSON.parse(user_settings);
        let user_data: any = null;
        console.log(typeof old_users_settings);
        old_users_settings.forEach((user: any) => {
            if (user.id === authentication.user.id) {
                user_data = user;
            }
        });
        const new_user_settings: any = [];
        if (user_data !== null) {
            old_users_settings.forEach((user: any) => {
                if (user.id === authentication.user.id) {
                    user.left = -35 / image_mask_size * image_props.left;
                    console.log(user.left);
                    user.top = -35 / image_mask_size * image_props.top;
                    console.log(user.top);
                    user.url = image_props.url;
                    user.object_fit_type = image_fit_type === 'img-fill' ? 'fill' : 'contain';
                    user.size = `${new_scale * 35}px`;
                    props.set_user_settings({
                        id: user.id,
                        left: -35 / image_mask_size * image_props.left,
                        top: -35 / image_mask_size * image_props.top,
                        url: image_props.url,
                        object_fit_type: image_fit_type === 'img-fill' ? 'fill' : 'contain',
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
                left: `${-35 / image_mask_size * image_props.left}px`,
                top: `${-35 / image_mask_size * image_props.top}px`,
                url: image_props.url,
                object_fit_type: image_fit_type === 'img-fill' ? 'fill' : 'contain',
                size: `${new_scale * 35}px`
            });
            props.set_user_settings({
                id: authentication.user.id,
                left: -35 / image_mask_size * image_props.left,
                top: -35 / image_mask_size * image_props.top,
                url: image_props.url,
                object_fit_type: image_fit_type === 'img-fill' ? 'fill' : 'contain',
                size: `${new_scale * 35}px`
            });
        }
        set_user_settings(JSON.stringify(new_user_settings))*/
    }

    React.useEffect(() => {
        initResizerFn();
        // user_settings.forEach((user_data: any) => {
        //     if (props.user.id === user_data.id) {
        //         // const scale = user_data.size / 35;
        //         // const size = 300 / scale;
        //         // const left = Number(user_data.left.split('px')[0]) / -35;
        //         // set_image_props({
        //         //     size: size,
        //         //     left: 
        //         // })
        //     }
        // });
    }, []);

    React.useEffect(() => {
    });

    return (
        <>
            <Popup  visible={props.change_image_popup}
                onHiding={() => handleClose()}
                className={styles['change-image-popup']}
                width={'auto'}
                height={'auto'}
            >
                <div className={styles['content-container']}
                    onClick={onComponentClick}
                >
                    <span className={styles['edit-image-container']}
                        onClick={onComponentClick}>
                        <div className={styles['change-size-tools']}
                            onClick={onComponentClick}
                        >
                            <div className={styles["file-input-container"]}
                                onClick={onComponentClick}>
                                <label className={styles["file-input-label"]} htmlFor="file-upload">
                                    <div className={styles['load-image-button']}>
                                        <div className={styles['cover-box']}
                                            // onClick={onLogoutClick}
                                        ></div>
                                        <div className={styles['content']}>
                                            <span className={styles['button-text']}>Load Image</span>
                                            <div className={'dx-icon-runner'}></div>
                                        </div>
                                    </div>
                                </label>
                                <input id="file-upload"
                                    className={styles['input-image']}
                                    type='file'
                                    onChange={inputChangeImage}
                                />
                            </div>
                            <div className={styles['buttons-container']}>
                                <div className={styles['plus-size']}
                                    onClick={onPlusButtonClick}
                                >+</div>
                                <div className={styles['minus-size']}
                                    onClick={onMinusButtonClick}
                                >-</div>
                            </div>
                            <div className={styles['object-fit-container']}>
                            <div className={styles['object-fit-fill']}
                                    onClick={onChangeImageFitTypeFill}
                                >1</div>
                                <div className={styles['object-fit-contain']}
                                    onClick={onChangeImageFitTypeContain}
                                >2</div>
                            </div>
                        </div>
                        <div className={`${styles['image-container']}`}
                            onClick={onComponentClick}>
                            {/* <RxAvatar className={styles['user-image']}/>
                            {image_src !== '' ?
                                <img src={image_props.url} className={styles[image_fit_type]} height='300px' width='300px' alt = 'No Image'/> :
                                null
                            }
                            <ImageMask
                                ref={mask_ref}
                                id='image-mask-3254'
                                className={styles['image-mask']}
                                width={`${image_mask_size}px`}
                                height={`${image_mask_size}px`}
                                // style={{left: image_props.left, top: image_props.top}}
                            />*/}
                        </div>
                    </span>
                    <div className={styles['save-image-button-container']}>
                        <div className={styles['save-image-button']}>
                            <div className={styles['cover-box']}
                                onClick={onSaveButtonClick}
                            ></div>
                            <div className={styles['content']}>
                                <span className={styles['button-text']}>Save Image</span>
                                <div className={'dx-icon-runner'}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </Popup>
        </>
    );
}