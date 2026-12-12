import {
    CancellationToken,
    Location,
    Position,
    ProviderResult,
    ReferenceContext,
    ReferenceProvider,
    TextDocument,
} from 'vscode';
import { FunctionCall } from '../scope/function/function-call';
import { FunctionDeclaration } from '../scope/function/function-declaration';
import { LogicalFunction } from '../scope/function/logical-function';
import { TypeDeclaration } from '../scope/type/type-declaration';
import { TypeUsage } from '../scope/type/type-usage';
import { VariableDeclaration } from '../scope/variable/variable-declaration';
import { VariableUsage } from '../scope/variable/variable-usage';
import { PositionalProviderBase } from './helper/positional-provider-base';

export class GlslReferenceProvider extends PositionalProviderBase<Array<Location>> implements ReferenceProvider {
    private referenceContext: ReferenceContext;

    public provideReferences(
        document: TextDocument,
        position: Position,
        context: ReferenceContext,
        token: CancellationToken
    ): ProviderResult<Location[]> {
        this.referenceContext = context;
        return this.processElements(document, position);
    }

    protected override processFunctionPrototype(fp: FunctionDeclaration): Array<Location> {
        return this.processFunction(fp.logicalFunction);
    }

    protected override processFunctionDefinition(fd: FunctionDeclaration): Array<Location> {
        return this.processFunction(fd.logicalFunction);
    }

    protected override processFunctionCall(fc: FunctionCall): Array<Location> {
        return this.processFunction(fc.logicalFunction);
    }

    protected override processVariableDeclaration(vd: VariableDeclaration): Array<Location> {
        return this.processDeclaration(vd);
    }

    protected override processVariableUsage(vu: VariableUsage): Array<Location> {
        return this.processUsage(vu);
    }

    protected override processTypeDeclaration(td: TypeDeclaration): Array<Location> {
        return this.processDeclaration(td);
    }

    protected override processTypeUsage(tu: TypeUsage): Array<Location> {
        return this.processUsage(tu);
    }

    private processFunction(lf: LogicalFunction): Array<Location> {
        const ret = new Array<Location>();
        if (!lf.getDeclaration().builtIn && !lf.getDeclaration().ctor) {
            for (const fp of lf.prototypes) {
                this.addLocation(ret, fp.nameInterval);
            }
            for (const fd of lf.definitions) {
                this.addLocation(ret, fd.nameInterval);
            }
        }
        for (const fc of lf.calls) {
            this.addLocation(ret, fc.nameInterval);
        }
        return ret;
    }

    private processDeclaration(element: TypeDeclaration | VariableDeclaration): Array<Location> {
        const ret = new Array<Location>();
        if (!element.builtin && this.referenceContext.includeDeclaration) {
            this.addLocation(ret, element.nameInterval);
        }
        for (const usage of element.usages) {
            this.addLocation(ret, usage.nameInterval);
        }
        return ret;
    }

    private processUsage(element: TypeUsage | VariableUsage): Array<Location> {
        const declaration = element.declaration;
        if (declaration) {
            return this.processDeclaration(declaration);
        } else {
            return [];
        }
    }
}
