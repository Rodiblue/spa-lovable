import React, { useState } from "react";
import { _t } from "../../../../localization/index.ts";
import styles from "./welcomePage.module.scss";
import LogoMynr from "../../../../assets/mynr_logo_light_default.svg";
import { MynrButton } from "../../../templates/mynrButton/mynrButton.tsx";
import { ReactSVG } from "react-svg";

interface WelcomePageProps {
  subtitle?: string;
  onLoginClick: () => Promise<void>;
}

const WelcomePage: React.FC<WelcomePageProps> = ({
  subtitle = _t("mynr_motto"),
  onLoginClick
}) => {
  // STATE
  const [isAnimated] = useState(false);
  const [startClicked] = useState(false);
  const [showButton] = useState(true);

  const handleStartClick = async () => {
    // Animation logic
    // setStartClicked(true);
    // setIsAnimated(true);
    // setTimeout(() => {
    //   setShowButton(false);
    // }, 600);
    await onLoginClick();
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
            <ReactSVG src={LogoMynr}/>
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
