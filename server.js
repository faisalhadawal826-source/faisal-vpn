const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(cors());
app.use(express.static('public'));

app.use('/proxy', createProxyMiddleware({
  router: (req) => req.query.url,
  changeOrigin: true,
  pathRewrite: { '^/proxy': '' },
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Faisal VPN Server running on port ${PORT}`);
});
