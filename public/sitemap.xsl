<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
                xmlns:html="http://www.w3.org/TR/REC-html40"
                xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
                xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <title>XML Sitemap | Webworks &amp; Consulting</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <style type="text/css">
          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            font-size: 13px;
            color: #1a1a1a;
            background-color: #fafafa;
            margin: 0;
            padding: 40px 20px;
          }
          .container {
            max-width: 1200px;
            margin: 0 auto;
            background-color: #ffffff;
            padding: 48px;
            border-radius: 32px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.02);
            border: 1px solid #f0f0f0;
          }
          .header {
            margin-bottom: 32px;
            border-bottom: 1px solid #f0f0f0;
            padding-bottom: 24px;
          }
          h1 {
            font-size: 32px;
            font-weight: 900;
            color: #000000;
            margin: 0 0 12px 0;
            letter-spacing: -0.04em;
          }
          h1 span {
            color: #ff3366; /* Webworks signature accent */
          }
          p.subtitle {
            color: #666;
            margin: 0;
            font-size: 14px;
            font-weight: 500;
            line-height: 1.6;
          }
          .stats {
            display: inline-flex;
            gap: 40px;
            margin-bottom: 32px;
            background-color: #fafafa;
            padding: 16px 32px;
            border-radius: 20px;
            border: 1px solid #f0f0f0;
          }
          .stat-label {
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 0.15em;
            color: #888;
            font-weight: 800;
            margin-bottom: 4px;
          }
          .stat-value {
            font-size: 24px;
            font-weight: 900;
            color: #000;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            margin-top: 16px;
          }
          th {
            background-color: #000000;
            color: #ffffff;
            padding: 18px 24px;
            font-size: 10px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.15em;
          }
          th:first-child {
            border-top-left-radius: 16px;
            border-bottom-left-radius: 16px;
          }
          th:last-child {
            border-top-right-radius: 16px;
            border-bottom-right-radius: 16px;
          }
          td {
            padding: 18px 24px;
            border-bottom: 1px solid #f5f5f5;
            color: #333;
            font-weight: 500;
          }
          tr:hover td {
            background-color: #fafafa;
          }
          a {
            color: #000;
            text-decoration: none;
            font-weight: 700;
            transition: color 0.2s;
          }
          a:hover {
            color: #ff3366;
          }
          .priority-badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 6px 12px;
            border-radius: 10px;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 0.05em;
          }
          .priority-high {
            background-color: #e6f7ed;
            color: #1f8b4c;
          }
          .priority-med {
            background-color: #e8f4fd;
            color: #0066cc;
          }
          .priority-low {
            background-color: #f5f5f5;
            color: #666;
          }
          .lang-list {
            display: flex;
            gap: 6px;
          }
          .lang-badge {
            background-color: #f0f0f0;
            color: #000;
            font-size: 9px;
            font-weight: 800;
            padding: 4px 8px;
            border-radius: 6px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border: 1px solid #e5e5e5;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>WEBWORKS<span>&amp;</span>CO Sitemap</h1>
            <p class="subtitle">This XML Sitemap contains <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> URLs with localized alternatives. It is generated to guide search engine crawlers and optimize platform indexing.</p>
          </div>
          
          <div class="stats">
            <div>
              <div class="stat-label">Total Indexed Pages</div>
              <div class="stat-value"><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></div>
            </div>
            <div>
              <div class="stat-label">Target Locales</div>
              <div class="stat-value">FR / EN</div>
            </div>
          </div>
          
          <table>
            <thead>
              <tr>
                <th width="50%">Location URL</th>
                <th width="12%">Priority</th>
                <th width="13%">Change Freq</th>
                <th width="15%">Last Modified</th>
                <th width="10%">Languages</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td>
                    <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                  </td>
                  <td>
                    <span>
                      <xsl:attribute name="class">
                        <xsl:choose>
                          <xsl:when test="sitemap:priority &gt;= 0.9">priority-badge priority-high</xsl:when>
                          <xsl:when test="sitemap:priority &gt;= 0.7">priority-badge priority-med</xsl:when>
                          <xsl:otherwise>priority-badge priority-low</xsl:otherwise>
                        </xsl:choose>
                      </xsl:attribute>
                      <xsl:value-of select="sitemap:priority"/>
                    </span>
                  </td>
                  <td>
                    <xsl:value-of select="sitemap:changefreq"/>
                  </td>
                  <td>
                    <xsl:value-of select="substring(sitemap:lastmod, 0, 11)"/>
                  </td>
                  <td>
                    <div class="lang-list">
                      <xsl:for-each select="xhtml:link">
                        <span class="lang-badge">
                          <xsl:value-of select="@hreflang"/>
                        </span>
                      </xsl:for-each>
                    </div>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
