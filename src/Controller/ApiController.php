<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ApiController extends AbstractController
{
    #[Route('/api/login', name: 'api_login', methods: ['GET'])]
    public function login(): JsonResponse
    {
        return new JsonResponse([
            'status' => 'ok',
            'message' => 'réussi'
        ]);
    }
}