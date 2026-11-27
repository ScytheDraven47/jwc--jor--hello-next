import './styles.css'

function RootLayout({ children }) {
	const currentTime = new Date().toLocaleString()
	return (
		<html lang='en'>
			<body>
				{children}
				<footer>
					<p>Page rendered on {currentTime}</p>
				</footer>
			</body>
		</html>
	)
}

export default RootLayout
