import _ from 'lodash';

export function createRequestValidator({ params, body, query }) {
    let isValid = true;
    let errors = [];
    function checkParamContains(key) {
        if (!isValid) return;
        if (_.isEmpty(params[key])) {
            isValid = false;
            errors.push(`${ key } is missing in request params`);
        }
    }
    function checkQueryContains(key) {
        if (!isValid) return;
        if (_.isEmpty(query[key])) {
            isValid = false;
            errors.push(`${ key } is missing in request query`);
        }
    }
    function checkBodyContains(key) {
        checkHasBody();
        if (!isValid) return;
        if (!_.has(body, key)) {
            isValid = false;
            errors.push(`${ key } is missing in request body`);
        }
    }
    function checkHasBody() {
        if (!isValid) return;
        if (_.isEmpty(body)) {
            isValid = false;
            errors.push('request body is missing');
        }
    }
    function getResult() {
        return { isValid, errors };
    }
    return {
        checkQueryContains,
        checkParamContains,
        checkBodyContains,
        checkHasBody,
        getResult,
    };
}