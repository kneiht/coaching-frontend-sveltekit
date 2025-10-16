<script lang="ts">
	import background from '$lib/assets/backgrounds/background.webp';
	import Header from '$lib/components/landing/Header.svelte';
	import { fade } from 'svelte/transition';
</script>

<svelte:head>
	<title>Không tìm thấy trang</title>
	<link
		href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<Header />

<main>
	<div
		class="error-container"
		style="background-image: url({background}); background-size: cover; background-position: center; position: relative;"
		in:fade={{ duration: 300 }}
	>
		<div class="stars"></div>
		<div class="content">
			<div class="error-code">404</div>
			<div class="error-message">
				<h1>Không tìm thấy trang</h1>
				<p>Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.</p>
			</div>
			<a href="/" class="home-button">Quay về trang chủ</a>
		</div>
	</div>
</main>

<style>
	/* Container chính */
	.error-container {
		position: relative;
		width: 100vw;
		height: 100vh;
		background-size: cover;
		background-position: center;
		display: flex;
		justify-content: center;
		align-items: center;
		color: white;
		overflow: hidden;
		padding: 3rem;
	}

	/* Nội dung chính */
	.content {
		position: relative;
		z-index: 3;
		text-align: center;
		max-width: 600px;
		padding: 2rem;
		background: rgba(0, 0, 0, 0.2);
		backdrop-filter: blur(10px);
		border-radius: 20px;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	/* Mã lỗi 404 */
	.error-code {
		font-size: 8rem;
		font-weight: 800;
		margin: 0;
		line-height: 1;
		background: linear-gradient(135deg, #6e8efb, #a777e3);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		text-shadow: 0 0 20px rgba(110, 142, 251, 0.4);
		animation: pulse 3s infinite alternate;
		position: relative;
	}

	/* Thông báo lỗi */
	.error-message {
		margin: 2rem 0;
	}

	.error-message h1 {
		font-size: 2rem;
		margin: 0 0 1rem;
		font-weight: 600;
	}

	.error-message p {
		font-size: 1.1rem;
		margin: 0;
		opacity: 0.8;
	}

	/* Nút quay về trang chủ */
	.home-button {
		display: inline-block;
		padding: 0.8rem 2rem;
		margin-top: 2rem;
		background: linear-gradient(135deg, #6e8efb, #a777e3);
		color: white;
		text-decoration: none;
		border-radius: 50px;
		font-weight: 600;
		letter-spacing: 1px;
		transition: all 0.3s ease;
		box-shadow: 0 4px 15px rgba(110, 142, 251, 0.4);
		position: relative;
		overflow: hidden;
	}

	.home-button:hover {
		transform: translateY(-3px);
		box-shadow: 0 8px 25px rgba(110, 142, 251, 0.5);
	}

	.home-button::after {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
		transition: 0.5s;
	}

	.home-button:hover::after {
		left: 100%;
	}

	/* Responsive */
	@media (max-width: 768px) {
		.error-code {
			font-size: 6rem;
		}

		.error-message h1 {
			font-size: 1.5rem;
		}

		.error-message p {
			font-size: 1rem;
		}
	}

	@media (max-width: 480px) {
		.error-code {
			font-size: 4rem;
		}

		.content {
			padding: 1.5rem;
		}

		.error-message h1 {
			font-size: 1.2rem;
		}

		.home-button {
			padding: 0.7rem 1.5rem;
			font-size: 0.9rem;
		}
	}
</style>
