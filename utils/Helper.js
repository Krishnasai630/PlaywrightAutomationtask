export class Helper {

    static generateRandomUser() {

        const random = Math.floor(Math.random() * 10000);

        return {
            name: `SaiUser${random}`,
            job: `QAEngineer${random}`
        };
    }

    static generateUpdatedUser() {

        const random = Math.floor(Math.random() * 10000);

        return {
            name: `UpdatedSai${random}`,
            job: `SeniorQA${random}`
        };
    }
}