import React, { useEffect, useRef, useState } from "react";
import Button from "devextreme-react/button";
import { useSelector } from "react-redux";
import { _t } from "../../../localization";
import styles from "./welcomePage.module.scss";
import LogoMynr from "../../../assets/mynr_logo_light_default.svg";
import { MynrButton } from "../../../components/templates/mynrButton/mynrButton.tsx";

interface WelcomePageProps {
  subtitle?: string;
}

const WelcomePage: React.FC<WelcomePageProps> = ({
  subtitle = _t("mynr_motto"),
}) => {
  const [isAnimated, setIsAnimated] = useState(false);
  const [startClicked, setStartClicked] = useState(false);
  const [showButton, setShowButton] = useState(true);

  const handleStartClick = () => {
    setStartClicked(true);
    setIsAnimated(true);
    setTimeout(() => {
      setShowButton(false);
    }, 600);
  };

  return (
    <div className={styles.pageContainer}>
    <div className={styles.page}>
      <div
        className={`${styles.background_slider} ${
          isAnimated ? styles.animated : ""
        }`}
      >
        <div className={styles.particles}></div>
        <div
          className={`${styles.holder} ${isAnimated ? styles.animated : ""}`}
        >
          <div
            className={styles.logoButton}
          >
            <img src={LogoMynr} alt="mynr logo" className={styles.title} />
          </div>
          <h2 className={styles.subtitle}>{subtitle}</h2>
          {showButton && (
            <div
              className={`${styles.buttonContainer} ${
                startClicked ? styles.fadeOut : ""
              }`}
            >
              <MynrButton
                buttonSize="large"
                buttonStyle="primary"
                text={_t('start')}
                onClick={handleStartClick}
              />
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
};

export { WelcomePage };
