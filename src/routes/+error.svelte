<script lang="ts">
	import background from '$lib/assets/backgrounds/background_1.webp';
	import Header from '$lib/components/shared/Header.svelte';
	import { fade } from 'svelte/transition';
</script>

<svelte:head>
	<title>Không tìm thấy trang - ChillTeacher</title>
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

	/* Overlay màu tối */
	.error-container::before {
		content: '';
		position: absolute;
		inset: 0;
		background: rgba(90, 101, 152, 0.512);
		z-index: 1;
	}

	/* Hiệu ứng sao lấp lánh */
	.stars {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 2;
		background: transparent;
		overflow: hidden;
	}

	.stars::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-image:
			radial-gradient(2px 2px at 20px 30px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 40px 70px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 50px 160px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 90px 40px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 130px 80px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 160px 120px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 200px 20px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 240px 60px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 280px 100px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 320px 40px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 360px 80px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 400px 120px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 440px 60px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 480px 20px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 520px 80px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 560px 40px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 600px 100px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 640px 60px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 680px 20px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 720px 80px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 760px 40px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 800px 100px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 840px 60px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 880px 20px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 920px 80px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 960px 40px, white, rgba(0, 0, 0, 0)),
			radial-gradient(2px 2px at 1000px 100px, white, rgba(0, 0, 0, 0));
		background-size: 1000px 1000px;
		animation: twinkle 8s linear infinite;
		opacity: 0.3;
	}

	@keyframes twinkle {
		0% {
			transform: translateY(0);
		}
		100% {
			transform: translateY(-1000px);
		}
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

	@keyframes pulse {
		0% {
			transform: scale(1);
		}
		100% {
			transform: scale(1.05);
		}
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
