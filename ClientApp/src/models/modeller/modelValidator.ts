import { CSModel, IEntity, IRelation } from '.';
import { _t } from '../../localization';
import { IDataGraphInstance } from '../data-graph/dataGraphInstance';



export class PropertyValidationRules {

    public static isUniqueName = (item: IEntity | IRelation, newName: string, propertyId: string): boolean => {
        if (newName) {
            const props = item.properties.filter(i => i.name.toLocaleLowerCase() === newName.toLocaleLowerCase() && i.id !== propertyId);
            return props.length === 0;
        }
        return true;
    };

    public static isSqlKeyword(name: string): boolean {
        return NameValidationRules.isSqlKeyword(name);
    }
}


export class ModelValidator {

    private errorMsg: Record<string, string[]>;
    private isModelValid: boolean;


    constructor() {
        this.errorMsg = {};
        this.isModelValid = true;
    }

    validate(model: CSModel): boolean {

        this.errorMsg = {};
        this.isModelValid = true;

        model.entities.forEach(e => {
            // 1. Required
            this.validateRequired(e.name);

            // 2. Allowed chars ^[a-zA-Z_]+[a-zA-Z_0-9]+$
            this.validateNameRegex(e.name);

            // 3. Unique name entity-relation level
            this.validateUniqueEntityRelationName(model, e.name, e.id);

            // 4. property level validations
            e.properties.forEach(p => {
                // 4a. Unique name property level
                this.validateUniquePropertyName(e, p.name, p.id);
                // 4b. SQL Keyword property level
                this.validateIsSqlKeyword(p.name);
            });

            // 5. SQL keyword
            this.validateIsSqlKeyword(e.name);
        });

        model.relations.forEach(r => {
            // 1. Required
            this.validateRequired(r.name);

            // 2. Allowed chars ^[a-zA-Z_]+[a-zA-Z_0-9]+$
            this.validateNameRegex(r.name);

            // 3. Unique name entity-relation level
            this.validateUniqueEntityRelationName(model, r.name, r.id);

            // 4. property level validations
            r.properties.forEach(p => {
                // 4a. Unique name property level
                this.validateUniquePropertyName(r, p.name, p.id);
                // 4b. SQL Keyword property level
                this.validateIsSqlKeyword(p.name);
            });

            // 5. SQL keyword
            this.validateIsSqlKeyword(r.name);

            // 6. Source and target required
            this.validateRelationSourceTargetRequired(r);

            // 7. Source and target different
            this.validateRelationSourceTargetDifferent(r);

        });

        return this.isModelValid;
    }

    isValid(): boolean {
        return this.isModelValid;
    }

    getErrorMessages(): Record<string, string[]> {
        return this.errorMsg;
    }

    private getErrorEntry(key: string): string[] {
        return this.errorMsg[key] = (typeof this.errorMsg[key] === 'object' ? this.errorMsg[key] : []);
    }

    private setErrorEntry(key: string, value: string) {
        if (-1 === this.getErrorEntry(key).indexOf(value)) {
            this.getErrorEntry(key).push(value);
        }
    }

    private validateRequired(name: string) {
        if (name.trim() === "") {
            this.isModelValid = false;
            this.setErrorEntry('required', _t('field_required', name));
        }
    }

    private validateNameRegex(name: string) {
        if (!NameValidationRules.isValidName(name)) {
            this.isModelValid = false;
            this.setErrorEntry(name, _t('allowed_characters', '[a-z _ 0-9]'));
        }
    }

    private validateUniqueEntityRelationName(model: CSModel, name: string, id: string) {
        if (!ModelValidationRules.isUniqueEntityRelationName(model, name, id)) {
            this.isModelValid = false;
            this.setErrorEntry(name, _t('already_exists', `Name ${name}`));
        }
    }

    private validateUniquePropertyName(obj: IEntity | IRelation, name: string, id: string) {
        if (!PropertyValidationRules.isUniqueName(obj, name, id)) {
            this.isModelValid = false;
            this.setErrorEntry(name, _t('already_exists', `${_t('property')} ${name}`));
        }
    }

    private validateIsSqlKeyword(name: string) {
        if (NameValidationRules.isSqlKeyword(name)) {
            this.isModelValid = false;
            this.setErrorEntry(name, `${_t('keyword_forbidden')} (${name})`);
        }
    }

    private validateRelationSourceTargetRequired(relation: IRelation) {
        if (!relation.source || !relation.target) {
            this.isModelValid = false;
            if (!relation.source) {
                this.setErrorEntry(relation.name, `${_t('relation')}: ${_t('field_required', _t('source'))}`);
            }
            if (!relation.target) {
                this.setErrorEntry(relation.name, `${_t('relation')}: ${_t('field_required', _t('target'))}`);
            }
        }
    }

    private validateRelationSourceTargetDifferent(relation: IRelation) {
        if (relation.source === relation.target) {
            this.isModelValid = false;
            this.setErrorEntry(relation.name, `_t('must_be_different', [_t('target'), _t('source')])`);
        }
    }

}


export class ModelValidationRules {

    public static isUniqueEntityRelationName = (model: CSModel | undefined, name: string, itemId: string): boolean => {
        if (name) {
            return (model?.entities.find(e => e.name.toLocaleLowerCase() === name.toLocaleLowerCase() && e.id !== itemId) === undefined
                && model?.relations.find(e => e.name.toLocaleLowerCase() === name.toLocaleLowerCase() && e.id !== itemId) === undefined);
        }
        return true;
    };

}

export class NameValidationRules {

    public static REGEX_NAME_CHARS: string = "^[a-zA-Z_]+[a-zA-Z_0-9]+$";

    public static isUniqueDataGraphInstanceName = (dataGraphInstances: IDataGraphInstance[], name: string): boolean => {
        if (name) {
            let nameFound = dataGraphInstances.find(e => e.name.toLocaleLowerCase() === name.toLocaleLowerCase());
            if(nameFound === undefined)
            {return false;}
        }
        return true;
    };

    public static isValidName(name: string) {
        const regex = new RegExp(NameValidationRules.REGEX_NAME_CHARS);
        return regex.test(name);
    }

    public static isSqlKeyword(name: string): boolean {
        const keyWords: string[] = ["add", "all", "alter", "and", "any", "as", "asc", "between", "case", "check", "column", "constraint",
            "create", "database", "default", "delete", "desc", "distinct", "drop", "exec", "exists", "from", "group", "having", "in", "index",
            "inner", "insert", "join", "like", "limit", "not", "or", "order", "outer", "procedure", "rownum", "select", "set", "table", "top",
            "truncate", "union", "unique", "update", "values", "view", "where"];
        if (keyWords.find(w => w === name.toLocaleLowerCase())) {
            return true;
        }
        return false;
    }
}

