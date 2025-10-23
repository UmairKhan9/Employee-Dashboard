const path = require('path');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

// The port for your ASP.NET backend
const aspNetPort = 44384; 
// The port for your React dev server
const devServerPort = 3001;

module.exports = (env, argv) => {
    const isDevelopment = argv.mode === 'development';
    // This new variable checks if we are running the full dev server
    const isDevServer = isDevelopment && env.WEBPACK_SERVE;

    return {
        context: __dirname,
        entry: "./Scripts/React/src/index.jsx",
        resolve: {
            extensions: ['.js', '.jsx']
        },
        output: {
            path: path.resolve(__dirname, 'Scripts/React/dist'),
            filename: "bundle.js",
            // The publicPath is now dynamic, which is more robust
            publicPath: isDevServer ? `http://localhost:${devServerPort}/` : '/Scripts/React/dist/',
        },
        devServer: {
            port: devServerPort,
            hot: true,
            https: false, 
            historyApiFallback: true,
            client: {
                overlay: true,
            },
            proxy: {
                '/': {
                    target: `https://localhost:${aspNetPort}`,
                    secure: false, 
                    changeOrigin: true
                }
            }
        },
        module: {
            rules: [{
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react'],
                        plugins: [
                            // The Hot Reloading plugin is now ONLY added when using the dev server
                            isDevServer && require.resolve('react-refresh/babel')
                        ].filter(Boolean)
                    }
                }
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            }]
        },
        plugins: [
            // The Hot Reloading plugin is now ONLY added when using the dev server
            isDevServer && new ReactRefreshWebpackPlugin()
        ].filter(Boolean),
        devtool: isDevelopment ? 'inline-source-map' : 'source-map',
    };
};