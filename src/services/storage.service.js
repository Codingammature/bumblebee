const ImageKitModule = require("@imagekit/nodejs");
const ImageKit = ImageKitModule.default || ImageKitModule;

const imageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadFile(file) {
    // ImageKit Node SDK exposes upload via the `files` resource
    // Use the promise-style API returned by `files.upload`.
    const params = {
        file,
        fileName: "music_" + Date.now(),
        folder: "a",
    };

    const result = await imageKitClient.files.upload(params);
    return result;
}

module.exports = {      
    uploadFile,
};