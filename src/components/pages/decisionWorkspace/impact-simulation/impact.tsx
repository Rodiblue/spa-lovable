import React from 'react';
import styles from './impact.module.scss';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { ICsFunction, ICsFunctionParameter, IProject, IWorkspace, UserDatabase } from '../../../../models';
import {
    csFunctionActions,
    userdatabaseActions,
    decisionPoolActions,
    aiAssistentPageActions
} from '../../../../redux/actions';
import { OptimizeTable } from './components/optimize-table/optimize-table';
import { ChartsData } from './components/charts-data/charts-data';
import { csTaskService, dataService } from '../../../../services';
import { MynrButton } from '../../../../components/templates/mynrButton/mynrButton';
import ImpactViewOne from '../../../../assets/impact-page/impact-view-1-icon.svg?react';
import ImpactViewTwo from '../../../../assets/impact-page/impact-view-2-icon.svg?react';
import { IChart, IDiagram, IFunctionImpact, ITable } from '../../../../models/impact-page/impactData';
import { FunctionAnswer } from '../../../../redux/reducers/csFunction.reducer';
import DecisionPoolIcon from '../../../../assets/impact-page/decision-pool-icon.svg?react';
import { FunctionLoadingPopup } from './components/function-loading-popup/function-loading-popup';
import AiAssistantRobotIcon from '../../../../assets/icons/ai-robot-icon-16x16.svg?react';

enum Tabs {
    CHARTS = 0,
    TABLE = 1
}

interface IImpactPageProps {
    selectedWorkspace: IWorkspace;
    userdatabase: UserDatabase | undefined;
    getUserdatabaseForWorkspace: Function;
    project: IProject;
    csFunctions: ICsFunction[];
    csWsFunctions: ICsFunction[];
    selectedImpactCsFunction: ICsFunction | undefined;
    selectImpactCsFunction: Function;
    updateDecisionPoolVisible: Function;
    authentication: any;
    callFunction: Function;
    lastFunctionCall: {functionId: string; answer: FunctionAnswer;};
    updateImpactFunctionLoading: (impact_function_loading: boolean) => void;
    impact_function_loading: boolean;
    updateIsAiAssistentPopupVisible: (isAiAssistentPopupVisible: boolean) => void;
}

interface IImpactPageState {
    complexityImpactMaxValue: number;
    rerender: boolean;
    chartsData: IChart[];
    tabSelection: Tabs;
    loading: boolean;
}

class ImpactPage extends React.Component<IImpactPageProps, IImpactPageState> {

    constructor(props: IImpactPageProps) {
        super(props);
        this.state = {
            complexityImpactMaxValue: 0,
            rerender: true,
            chartsData: [],
            tabSelection: Tabs.CHARTS,
            loading: true,
        };
    };

    componentDidMount(): void {
        this.functionLoading();
    };

    componentDidUpdate(prevProps: Readonly<IImpactPageProps>): void {
        if (prevProps.selectedImpactCsFunction !== this.props.selectedImpactCsFunction) {
            this.parseImpactData();
            this.setState({rerender: false});
        }
        if (prevProps.lastFunctionCall !== this.props.lastFunctionCall) {
            console.debug(this.props.lastFunctionCall);
            if (this.props.lastFunctionCall.answer === FunctionAnswer.EXECUTED) {
                let newSelectImpactCsFunction: ICsFunction | undefined = undefined;
                if (this.props.selectedImpactCsFunction !== undefined) {
                    newSelectImpactCsFunction = { ...this.props.selectedImpactCsFunction};
                }
                this.props.selectImpactCsFunction(newSelectImpactCsFunction);
            }
        }
    }

    functionLoading = async () => {
        if (this.props.selectedImpactCsFunction === undefined) {
            const csWsFunctions = this.props.csWsFunctions;
            let newFunctionsImpactData: IFunctionImpact[] = [];
            const functionTaskss = await csTaskService.getCsTaskList({ workspaceId: this.props.selectedWorkspace?.id });
            console.log(functionTaskss);
            const entries = functionTaskss.data;
            csWsFunctions.forEach((func: ICsFunction, index: number) => {
                if (func.csFunctionCategoryId === 8) {
                    let status: number = 0;
                    csWsFunctions.forEach((func_2: any) => {
                        if (func_2.id === func.id) {
                            const functionsTasks = entries.filter((task: any) => task.operationId === func.id);
                            let calculationStatus = 0;
                            if (functionsTasks.length !== 0) {
                                const task: any = functionsTasks[0];
                                if (task.csTaskStatusName === 'finished') {
                                    calculationStatus = 1;
                                }
                                else if (task.csTaskStatusName === 'canceled') {
                                    calculationStatus = 2;
                                }
                            }
                            status = calculationStatus;
                        }
                    });
                    if (status === 1) {
                        newFunctionsImpactData.push({
                            csFunction: func,
                            function_name: func.name,
                            function_id: func.id,
                            function_label: func.function_label,
                            index: newFunctionsImpactData.length,
                            status: status
                        });
                    }
                }
            });
            if (newFunctionsImpactData.length !== 0) {
                this.props.selectImpactCsFunction(newFunctionsImpactData[0].csFunction);
            }
        }
        this.parseImpactData();
    };

    parseImpactData = async () => {
        if (this.props.selectedImpactCsFunction !== undefined) {
            const tableName: string = this.props.selectedImpactCsFunction?.function_label + '_diagram';
            const entries = await dataService.getTableDataForWorkspace(this.props.selectedWorkspace.id, tableName.toLocaleLowerCase());
            let chartsData: IChart[] = [];
            entries.forEach((table: ITable) => {
                if (chartsData.length !== 0) {
                    let counter: number = 0;
                    chartsData.forEach((chart: IChart) => {
                        if (chart.category_name === table.category) {
                            counter++;
                            chart.diagrams.push({
                                diagram_name: table.diagram,
                                before: table.before,
                                after: table.after,
                                after_rel: table.after/table.before,
                                delta: table.delta,
                                delta_percent: table.delta_percent,
                                phased_out: table.phased_out,
                                phased_out_percent: table.phased_out_percent,
                                impacted: table.impacted,
                                impacted_percent: table.impacted_percent
                            });
                            if (chart.complexityImpactMaxValue < table.before) {
                                chart.complexityImpactMaxValue = table.before;
                            }
                            const newAmount = chart.amount + 1;
                            const oneRow = chart.tableData[0];
                            oneRow[`${newAmount}`] = table.diagram;
                            const twoRow = chart.tableData[1];
                            twoRow[`${newAmount}`] = `${table.before}`;
                            const threeRow = chart.tableData[2];
                            threeRow[`${newAmount}`] = `${table.after}`;
                            const fourRow = chart.tableData[3];
                            fourRow[`${newAmount}`] = `${table.impacted}`;
                            const fiveRow = chart.tableData[4];
                            fiveRow[`${newAmount}`] = `${table.phased_out}`;
                            const sixRow = chart.tableData[5];
                            if (Number(String((table.delta_percent * 100).toFixed(3)).split('.')[1]) > 0) {
                                sixRow[`${newAmount}`] = `${(table.delta_percent * 100).toFixed(3)}%`;
                            }
                            else {
                                sixRow[`${newAmount}`] = `${(table.delta_percent * 100).toFixed(0)}%`;
                            }
                            chart.tableData = [oneRow, twoRow, threeRow, fourRow, fiveRow, sixRow];
                            chart.amount = newAmount;
                        }
                    });
                    if (counter === 0) {
                        const oneRow = {0: '', 1: table.diagram};
                        const twoRow = {0: 'Before', 1: `${table.before}`};
                        const threeRow = {0: 'After', 1: `${table.after}`};
                        const fourRow = {0: 'Impacted', 1: `${table.impacted}`};
                        const fiveRow = {0: 'Phase Out', 1: `${table.phased_out}`};
                        const sixRow = {0: 'Delta Percent', 1: `${(table.delta_percent * 100).toFixed(3)}%`};
                        if (Number(String((table.delta_percent * 100).toFixed(3)).split('.')[1]) > 0) {
                            sixRow[1] = `${(table.delta_percent * 100).toFixed(3)}%`;
                        }
                        else {
                            sixRow[1] = `${(table.delta_percent * 100).toFixed(0)}%`;
                        }
                        chartsData.push({
                            category_name: table.category,
                            diagrams: [{
                                diagram_name: table.diagram,
                                before: table.before,
                                after: table.after,
                                after_rel: table.after/table.before,
                                delta: table.delta,
                                delta_percent: table.delta_percent,
                                phased_out: table.phased_out,
                                phased_out_percent: table.phased_out_percent,
                                impacted: table.impacted,
                                impacted_percent: table.impacted_percent
                            }],
                            tableData: [oneRow, twoRow, threeRow, fourRow, fiveRow, sixRow],
                            amount: 1,
                            complexityImpactMaxValue: table.before
                        });
                    }
                }
                else {
                    const oneRow = {0: '', 1: table.diagram};
                    const twoRow = {0: 'Before', 1: `${table.before}`};
                    const threeRow = {0: 'After', 1: `${table.after}`};
                    const fourRow = {0: 'Impacted', 1: `${table.impacted}`};
                    const fiveRow = {0: 'Phase Out', 1: `${table.phased_out}`};
                    const sixRow = {0: 'Delta Percent', 1: `${(table.delta_percent * 100).toFixed(3)}%`};
                    if (Number(String((table.delta_percent * 100).toFixed(3)).split('.')[1]) > 0) {
                        sixRow[1] = `${(table.delta_percent * 100).toFixed(3)}%`;
                    }
                    else {
                        sixRow[1] = `${(table.delta_percent * 100).toFixed(0)}%`;
                    }
                    chartsData.push({
                        category_name: table.category,
                        diagrams: [{
                            diagram_name: table.diagram,
                            before: table.before,
                            after: table.after,
                            after_rel: table.after/table.before,
                            delta: table.delta,
                            delta_percent: table.delta_percent,
                            phased_out: table.phased_out,
                            phased_out_percent: table.phased_out_percent,
                            impacted: table.impacted,
                            impacted_percent: table.impacted_percent
                        }],
                        tableData: [oneRow, twoRow, threeRow, fourRow, fiveRow, sixRow],
                        amount: 1,
                        complexityImpactMaxValue: table.before
                    });
                }
            });
            console.log(chartsData);
            this.setState({chartsData: chartsData});
        }
        this.setState({loading: false});
    };

    handleRun = (e: any) => {
        if (this.props.selectedImpactCsFunction !== undefined) {
            this.props.selectImpactCsFunction(this.props.selectedImpactCsFunction);
            const functionId = this.props.selectedImpactCsFunction.id;
            const workspaceId = this.props.selectedImpactCsFunction.workspaceId;
            const userId = this.props.authentication.user.id;
            const parameters: ICsFunctionParameter[] = this.props.selectedImpactCsFunction.csFunctionParameters;
            this.props.callFunction(functionId, this.props.selectedImpactCsFunction.csFunctionCategoryId, userId, workspaceId, parameters, true, false);
            this.props.updateImpactFunctionLoading(true);
        }
       return;
    };

    cellTypeRender = (data: any) => {
        return (
            <div style={{fontWeight: '600'}}>{data.data[0]}</div>
        );
    };

    render() {
        console.log(this.state.chartsData);
        const complexityImpactDiagrams: IDiagram[] = this.state.chartsData[1] !== undefined ? this.state.chartsData[1].diagrams : [];
        const complexityImpactTableData: any[] = this.state.chartsData[1] !== undefined ? this.state.chartsData[1].tableData : [];
        return (
            <div className={styles['impact-page-123']}>
                <div className={styles['page-header']}>
                    <div className={styles['page-header-top']}>
                        <div className={styles['title-btn-container']}>
                            <div className={styles['header-title']}>
                                Impact
                            </div>
                            <MynrButton
                                text='Run'
                                onClick={this.handleRun}
                                buttonStyle='primary'
                            />
                        </div>
                        {/* <ButtonMynr
                            label='Decision Pool'
                            onClick={() => this.props.updateDecisionPoolVisible(true)}
                            className={styles['decision-pool-btn']}
                            type='secondary'
                        /> */}
                        <div className={styles['right-part']}>
                            <button className={styles['ai-assistent-button']}
                                onClick={(e: any) => {this.props.updateIsAiAssistentPopupVisible(true)}}
                            >
                                <div className={styles['image-container']}>
                                    <AiAssistantRobotIcon/>
                                </div>
                                <div className={styles['button-text']}>Ask AI</div>
                            </button>
                            <button className={styles['open-decision-pool-button']}
                                onClick={(e: any) => {this.props.updateDecisionPoolVisible(true)}}
                            >
                                <div className={styles['button-image-box']}>
                                    <DecisionPoolIcon/>
                                </div>
                                <div className={styles['button-text']}>Decision Pool</div>
                            </button>
                        </div>
                    </div>
                    <div className={styles['impact-page-side-bar-menu-123']}>
                        <div
                            className={
                                this.state.tabSelection === Tabs.CHARTS
                                ? `${styles['impact-page-tab']} ${styles.active}`
                                : styles['impact-page-tab']
                            }
                            style={{ marginRight: '10px' }}
                            onClick={(e: any) => this.setState({ tabSelection: Tabs.CHARTS })}
                        >
                            <ImpactViewOne className={styles['impact-page-tab-icon']} />
                        </div>
                        <div
                            className={
                                this.state.tabSelection === Tabs.TABLE
                                ? `${styles['impact-page-tab']} ${styles.active}`
                                : styles['impact-page-tab']
                            }
                            onClick={(e: any) => this.setState({ tabSelection: Tabs.TABLE })}
                        >
                            <ImpactViewTwo className={styles['impact-page-tab-icon']} />
                        </div>
                    </div>
                </div>

                <div className={styles['impact-page-content']}>
                    {this.state.tabSelection === Tabs.CHARTS
                        ? <ChartsData
                            chartsData={this.state.chartsData}
                            complexityImpactDiagrams={complexityImpactDiagrams}
                            complexityImpactTableData={complexityImpactTableData}
                          />
                        : <OptimizeTable complexityImpactTableData={complexityImpactTableData} />}
                </div>
                <FunctionLoadingPopup/>
            </div>
        );
    }
}

// REACT-REDUX CONNECTION
// map redux state to component
function mapStateToProps(state: any) {
    const { csFunctions, csWsFunctions, selectedImpactCsFunction, lastFunctionCall, impact_function_loading } = state.csFunctions;
    const { selectedProject, selectedWorkspace } = state.appData;
    const userdatabase = state.userdatabase.db;
    const authentication = state.authentication;

    return {
        project: selectedProject,
        selectedWorkspace,
        userdatabase,
        csFunctions,
        csWsFunctions,
        selectedImpactCsFunction,
        authentication,
        lastFunctionCall,
        impact_function_loading,
    };
}

function mapDispatchToProps(dispatch: any) {
    return bindActionCreators(
        {
            getUserdatabaseForWorkspace: userdatabaseActions.getUserdatabaseForWorkspace,
            selectImpactCsFunction: csFunctionActions.selectImpactCsFunction,
            updateDecisionPoolVisible: decisionPoolActions.updateDecisionPoolVisible,
            callFunction: csFunctionActions.callFunction,
            updateImpactFunctionLoading: csFunctionActions.updateImpactFunctionLoading,
            updateIsAiAssistentPopupVisible: aiAssistentPageActions.updateIsAiAssistentPopupVisible,
        },
        dispatch
    );
}

// connect to redux
const connectedImpact = connect(mapStateToProps, mapDispatchToProps)(ImpactPage);
export { connectedImpact as ImpactPage };