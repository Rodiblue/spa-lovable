import React from 'react';
import styles from './spheres.module.scss';
import stackIcon from '../../assets/general/stack.svg';
import exitIcon from '../../assets/general/exit.svg';
import { MynrButton } from '../../components/templates/mynrButton/mynrButton';

const Spheres: React.FC = () => {
    const handleExit = () => {
        // Handle exit logic here
        console.log('Exit clicked');
    };

    return (
        <div className={styles['spheres']}>
            <div className={styles['spheres-header']}>
                <div className={styles['spheres-header-content']}>
                    <div className={styles['spheres-header-content-icon']}>
                        <img src={stackIcon} alt="Stack icon" />
                    </div>
                    <div className={styles['spheres-header-content-info']}>
                        <div className={styles['spheres-header-content-info-title']}> 
                            Sphere space
                        </div>
                        <div className={styles['spheres-header-content-info-description']}>
                            Manage your workspace spheres and analyses
                        </div>
                    </div>                    
                </div>
                <div className={styles['spheres-header-exit-button']}>
                    <MynrButton
                        onClick={handleExit}
                        icon={<img src={exitIcon} alt="Exit" />}
                        buttonStyle="tertiary"
                        buttonSize="XS"
                    />
                </div>
            </div>
            <div className={styles['spheres-content']}>
                <div className={styles['spheres-content-top']}>
                    <div className={styles['spheres-tabs']}>
                        <button className={styles['spheres-tab-active']}>
                            <span><i className="fa fa-info-circle" style={{marginRight: 4}}></i> Spheres</span>
                            <span className={styles['spheres-tab-count']}>4</span>
                        </button>
                        <button className={styles['spheres-tab-inactive']} disabled>
                            <span><i className="fa fa-info-circle" style={{marginRight: 4}}></i> Analyses</span>
                            <span className={styles['spheres-tab-count']}>6</span>
                        </button>
                    </div>

                    <MynrButton
                        onClick={() => {}}
                        icon={<span style={{fontSize: 20, marginRight: 4}}>+</span>}
                        buttonStyle="secondary"
                        buttonSize="small"
                    />
                </div>

                <div className={styles['spheres-content-middle']}></div>

                {/* Controls: Grid/List, Search, Add new */}
                <div className={styles['spheres-controls']}>
                    <div className={styles['spheres-view-toggle']}>
                        <button className={styles['spheres-view-toggle-btn']}>
                            <i className="fa fa-th"></i> Grid
                        </button>
                        <button className={`${styles['spheres-view-toggle-btn']} ${styles['active']}`}> 
                            <i className="fa fa-list"></i> List
                        </button>
                    </div>
                    <input className={styles['spheres-search']} placeholder="Search by keyword" />
                </div>

                {/* List of spheres */}
                <div className={styles['spheres-list']}>
                    {[1,2,3,4].map((item, idx) => (
                        <div className={styles['spheres-list-item']} key={idx}>
                            <div className={styles['spheres-list-thumb']}>
                                <img src={stackIcon} alt="Sphere thumbnail" />
                            </div>
                            <div className={styles['spheres-list-info']}>
                                <div className={styles['spheres-list-title']}><b>{['Customer-Case G','Portfolio quick check','Product familie 1','Product familie 2'][idx]}</b></div>
                                <div className={styles['spheres-list-meta']}>
                                    <span>Created</span>
                                    <span style={{margin: '0 8px'}}>|</span>
                                    <span>Analyses</span>
                                    <span className={styles['spheres-list-analyses-count']}>1</span>
                                </div>
                                <div className={styles['spheres-list-date']}>2 month ago</div>
                            </div>
                            <div className={styles['spheres-list-actions']}>
                                <MynrButton text="Launch" buttonStyle="secondary" buttonSize="small" onClick={() => {}} />
                                <button className={styles['spheres-list-menu']}><i className="fa fa-ellipsis-h"></i></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Spheres;
