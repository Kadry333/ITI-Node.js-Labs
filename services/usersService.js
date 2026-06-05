const fs = require('fs').promises;

const readUsers = async () => {
    const data = await fs.readFile('./data/users.json', 'utf-8');
    return JSON.parse(data);
};

const writeUsers = async (users) => {
    await fs.writeFile(
        './data/users.json',
        JSON.stringify(users, null, 2)
    );
};

const createUser = async (data) => {
    const users = await readUsers();

    const newUser = {
        id: users.length + 1,
        ...data
    };

    users.push(newUser);

    await writeUsers(users);

    return newUser;
};

const getUserById = async (id) => {
    const users = await readUsers();

    return users.find(user => user.id === Number(id));
};

const updateUser = async (id, data) => {
    const users = await readUsers();

    const userIndex = users.findIndex(
        user => user.id === Number(id)
    );

    if (userIndex === -1) {
        return null;
    }

    users[userIndex] = {
        ...users[userIndex],
        ...data
    };

    await writeUsers(users);

    return users[userIndex];
};

const deleteUser = async (id) => {
    const users = await readUsers();

    const userIndex = users.findIndex(
        user => user.id === Number(id)
    );

    if (userIndex === -1) {
        return null;
    }

    const deletedUser = users.splice(userIndex, 1)[0];

    await writeUsers(users);

    return deletedUser;
};

module.exports = {
    readUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
};