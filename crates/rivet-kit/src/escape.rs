//! Safe HTML escaping helpers for server-side rendered Rivet Kit markup.

/// Escapes HTML special characters (`&`, `<`, `>`, `"`, `'`) to prevent XSS
/// when interpolating untrusted strings into HTML content or attributes.
///
/// ```
/// use rivet_kit::escape::escape_html;
///
/// assert_eq!(
///     escape_html(r#"<script>"alert('x')&"</script>"#),
///     "&lt;script&gt;&quot;alert(&#x27;x&#x27;)&amp;&quot;&lt;/script&gt;"
/// );
/// ```
pub fn escape_html(input: &str) -> String {
    let mut escaped = String::with_capacity(input.len());
    for ch in input.chars() {
        match ch {
            '&' => escaped.push_str("&amp;"),
            '<' => escaped.push_str("&lt;"),
            '>' => escaped.push_str("&gt;"),
            '"' => escaped.push_str("&quot;"),
            '\'' => escaped.push_str("&#x27;"),
            _ => escaped.push(ch),
        }
    }
    escaped
}

#[cfg(test)]
mod tests {
    use super::escape_html;

    #[test]
    fn test_escape_html_prevents_xss() {
        assert_eq!(escape_html("Safe text 123"), "Safe text 123");
        assert_eq!(
            escape_html(r#"<img src="x" onerror='alert(1)&'>"#),
            "&lt;img src=&quot;x&quot; onerror=&#x27;alert(1)&amp;&#x27;&gt;"
        );
    }
}
