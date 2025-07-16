const path = require('path');
const Dotenv = require('dotenv-webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: process.env.NODE_ENV || 'development',
    entry: './src/index.tsx',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.[contenthash].js',
        publicPath: '/',
        clean: true,
    },
    module: {
        rules: [
            {
                test: /\.(ts|tsx)$/,
                exclude: /node_modules/,
                use: 'babel-loader',
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif|ico|webp)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'assets/[name].[hash][ext][query]'
                }
            },

        ],
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js', '.jsx'],
        alias: {
            "@components": path.resolve(__dirname, "src/components"),
            "@modules": path.resolve(__dirname, "src/modules"),
            "@services": path.resolve(__dirname, "src/services"),
            "@assets": path.resolve(__dirname, "src/assets"),
            "@public": path.resolve(__dirname, "public")
        }
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './index.html',
            // favicon: './public/favicon.ico' 
        }),
        new Dotenv({
            path: './.env', 
            safe: true, 
            systemvars: true, 
            silent: true, 
            defaults: false 
        })
    ],
    devServer: {
        static: {
            directory: path.join(__dirname, 'public'),
        },
        compress: true,
        port: 8080,
        hot: true,
        open: true,
        historyApiFallback: true,
        allowedHosts: 'all',
        client: {
            overlay: {
                errors: true,
                warnings: false,
            },
        },
    },
    // אופטימיזציה לפיצול קוד - חשוב לפרויקטים גדולים
    optimization: {
        splitChunks: {
            chunks: 'all',
            cacheGroups: {
                vendor: {
                    test: /[\\/]node_modules[\\/]/,
                    name: 'vendors',
                    chunks: 'all',
                },
            },
        },
    },
    devtool: process.env.NODE_ENV === 'production' ? 'source-map' : 'eval-source-map',
};