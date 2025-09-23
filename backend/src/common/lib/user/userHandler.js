import userHelper from '../../helpers/user.helper';
import { generateToken } from '../../util/authUtil';
import { generateHashPassword, validHashPassword } from '../../util/utilHelper';

export async function addNewUserHandler(input) {
    const { name, email, password } = input;

    if (!name || !email || !password) {
        throw 'Required fields are missing'
    }

    let user = await userHelper.getObjectByQuery({ 
        query: { email: email.toLowerCase() }
    });

    if (user) {
        throw 'User with this email already exists'
    }

    let data = {
        name: input.name,
        email: input.email,
        password: generateHashPassword(input.password)
    }

    const userData = await userHelper.addObject(data);

    const token = generateToken(userData._id, userData.email);

    return { userData, token}
}

export async function userLoginHandler(input) {
    const { email, password } = input;

    if (!email || !password) {
        throw 'Required fields are missing111'
    }

    let user = await userHelper.getObjectByQuery({ 
        query: { email: email.toLowerCase() }
    });

    if (!user) {
        throw 'User with this email does not exist'
    }

    if (!validHashPassword(password, user.password)) {
        throw 'Invalid password'
    }

    const token = generateToken(user._id, user.email);

    return { user, token }
}

export async function getUserDetailsHandler(input) {
    return await userHelper.getObjectById(input);
}

export async function updateUserDetailsHandler(input) {
    return await userHelper.directUpdateObject(input.objectId, input.updateObject);
}

export async function getUserListHandler(input) {
    const list = await userHelper.getAllObjects(input);
    const count = await userHelper.getAllObjectCount(input);
    return { list, count };
}

export async function deleteUserHandler(input) {
    return await userHelper.deleteObjectById(input);
}

export async function getUserByQueryHandler(input) {
    return await userHelper.getObjectByQuery(input);
}  
