const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
    mode: 'development',
    entry: {
        index: path.resolve(__dirname, 'src/index.js'),
        login: path.resolve(__dirname, 'src/login.js'),
        signup: path.resolve(__dirname, 'src/signup.js'),
        recovery: path.resolve(__dirname, 'src/recovery.js'),
        reset: path.resolve(__dirname, 'src/reset.js'),
        account: path.resolve(__dirname, 'src/account.js'),
        legal: path.resolve(__dirname, 'src/legal.js'),
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name][contenthash].js',
        clean: true,
        assetModuleFilename: '[name][ext]',
    },
    devtool: 'source-map',
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        port: 3000,
        open: true,
        hot: false,
        liveReload: true,
        watchFiles: ["src/**/*"],
        compress: true,
        historyApiFallback: true,
    },
    module: {
        rules: [
            {
                test: /\.scss$/,
                use: ['style-loader', 'css-loader', 'sass-loader'],
            },
            {
                test: /\.(png|svg|webp)$/i,
                type: 'asset/resource',
            }
        ]
    },
    plugins: [
        //Copy any external assets
        new CopyPlugin({
            patterns: [
                { from: 'src/assets/logo48.png', to: '' },
            ],
        }),
        new HtmlWebpackPlugin({
            title: 'BrowserAI',
            filename: 'index.html',
            template: 'src/index.html',
            chunks: ['index'],
            favicon: 'src/assets/favico.png',
        }),
        new HtmlWebpackPlugin({
            title: 'BrowserAI - Login',
            filename: 'login.html',
            template: 'src/login.html',
            chunks: ['login'],
            favicon: 'src/assets/favico.png',
        }),
        new HtmlWebpackPlugin({
            title: 'BrowserAI - Signup',
            filename: 'signup.html',
            template: 'src/signup.html',
            chunks: ['signup'],
            favicon: 'src/assets/favico.png',
        }),
        new HtmlWebpackPlugin({
            title: 'BrowserAI - Recovery',
            filename: 'recovery.html',
            template: 'src/recovery.html',
            chunks: ['recovery'],
            favicon: 'src/assets/favico.png',
        }),
        new HtmlWebpackPlugin({
            title: 'BrowserAI',
            filename: 'reset.html',
            template: 'src/reset.html',
            chunks: ['reset'],
            favicon: 'src/assets/favico.png',
        }),
        new HtmlWebpackPlugin({
            title: 'BrowserAI - Account',
            filename: 'account.html',
            template: 'src/account.html',
            chunks: ['account'],
            favicon: 'src/assets/favico.png',
        }),
        new HtmlWebpackPlugin({
            title: 'BrowserAI - Legal',
            filename: 'legal.html',
            template: 'src/legal.html',
            chunks: ['legal'],
            favicon: 'src/assets/favico.png',
        }),
    ],
}